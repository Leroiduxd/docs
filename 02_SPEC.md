# 02 — Spécification technique : Stock Tranche Pool

> **Avertissement permanent (UI + README + vidéo)** : prototype non audité, déployé sur testnet avec des tokens de test. Ne pas déposer de fonds réels. Non disponible aux utilisateurs US. Aucune représentation de droits sur les sociétés sous-jacentes.

## 1. Produit en trois phrases
1. Pour chaque action (ex. NVDA), un **pool perpétuel** reçoit le token de l'action ; les déposants choisissent **Earn (Senior)** ou **Boost (Junior)**.
2. Chaque semaine, le pool « règle » : le Senior reçoit la valeur de son dépôt plus un APR, plafonnée à ce que contient le pool ; le Junior reçoit tout le reste, donc une exposition ≈ 5x à l'action, sans liquidation.
3. On dépose une fois ; les positions se renouvellent seules ; on sort au prochain règlement, à la valeur liquidative, **en actions, sans swap**.

## 2. Mathématiques

Notation : `P` prix USD par token (WAD, *total-return* incl. multiplicateur), `S`,`J` tokens des buckets Senior/Junior, `N=S+J`.

**Règlement d'epoch** (début `t0`, prix `P0`, APR `a`, fin `t1`, prix `P1`, `dt=t1−t0`) :
```
fee   = min(J, N · feeBpsPerYear · dt / (1e4 · 365d))        // payé par le Junior
N'    = N − fee
K     = S · P0 · (1 + a · dt / (1e4 · 365d))                  // créance Senior en USD
S_end = min(N', floor(K / P1))                               // tokens
J_end = N' − S_end                                           // reste exact
```
`S_end + J_end + fee = N` toujours : **le protocole ne doit jamais plus de tokens qu'il n'en détient.**

**Bande de ratio** (valeurs au prix `P1`) : `3 ≤ Sv / Jv ≤ 5`, soit levier junior `L = 1 + Sv/Jv ∈ [4,6]`, cible 5.

**Admission** (après règlement et sorties ; `S0v,J0v` valeurs existantes, `pS,pJ` valeurs en attente) :
```
x = pJ ; y = pS
if S0v + y > 5·(J0v + x):  y = clamp(5·(J0v + x) − S0v, 0, pS)
elif S0v + y < 3·(J0v + x): x = clamp((S0v + y)/3 − J0v, 0, pJ)
fillS = y/pS ; fillJ = x/pJ            // scalaires WAD
```
**Sortie** : Senior toujours servi à 100 % à la NAV. Junior servi jusqu'à `maxExitV = Jv − Sv/5` (≥0), `exitFillJ = min(1, maxExitV / valeur demandée)`.

**NAV d'un share** : `bucket.tokens / bucket.shares` (comptabilité interne ; les dons directs de tokens n'affectent rien).

**APR du prochain epoch** : `apr = interp(table, L_post) + tilt`, bornes `[aprMin, aprMax]`.
`tilt += step` si du Junior reste non admis, `tilt −= step` si du Senior reste non admis (clamp `[tiltMin, tiltMax]`). Valeurs initiales : table `L=1,4,5,6,10 → 400, 500, 600, 800, 1500 bps`, `step=50`, `tilt ∈ [−300, +1000]`, `fee = 100 bps/an`. **À calibrer ; hypothèses, pas des prix de marché.**

## 3. Contrats (production ≈ 550 lignes ; tests exclus)

| Fichier | Rôle | Lignes |
|---|---|---|
| `src/TranchePool.sol` | Tout le moteur (un déploiement par action, pas de factory) | 350–450 |
| `src/OracleAdapter.sol` | Lit un `AggregatorV3Interface`, vérifie fraîcheur/statut marché | ~60 |
| `src/interfaces/IOracle.sol` | `read() → (price WAD, updatedAt, marketOpen)` | ~10 |
| `src/periphery/Zap.sol` *(optionnel P2)* | USDC → token via Uniswap v3 SwapRouter02, puis `deposit` | ~90 |
| `test/mocks/MockStock.sol`, `MockAggregator.sol` | Tokens et feed de test (`faucet()`, `updateAnswer`, `setMarketOpen`) | ~120 |

Dépendances OZ : `SafeERC20`, `ReentrancyGuard`, `Ownable2Step`, `Pausable`, `Math.mulDiv`. Pas de proxy. Pas d'ERC-20 de position (comptabilité interne, non transférable en MVP).

## 4. Stockage de `TranchePool`
```solidity
enum Side { Senior, Junior }
struct Bucket { uint256 tokens; uint256 shares; uint32 gen; }
struct Pending { uint128 amount; uint64 rollId; }          // dépôt en attente
struct ExitReq { uint128 shares; uint64 rollId; }
struct Holding { uint128 shares; uint32 gen; }
struct RollResult {                                        // par roll, par côté
  uint128 fillAdmit;  uint128 sharesPerToken;              // WAD
  uint128 fillExit;   uint128 tokensPerShare;              // WAD
  uint32  gen;
}
IERC20 public immutable token; IOracle public immutable oracle;
uint64 public immutable epochDuration;   // 7 days en prod, 1 h en démo testnet
Bucket[2] public buckets;
uint256[2] public pendingTotal; uint256[2] public exitReqTotal;
uint256 public rollId; uint64 public epochStart; uint64 public epochEnd;
uint256 public startPrice; uint32 public aprBps; int32 public tilt;
uint256 public feesAccrued; uint256 public unclaimed;       // dû aux utilisateurs
mapping(uint256 => RollResult[2]) public results;
mapping(Side => mapping(address => Pending)) public pending;
mapping(Side => mapping(address => ExitReq)) public exitReq;
mapping(Side => mapping(address => Holding)) public holding;
mapping(address => uint256) public claimable;
// paramètres admin bornés : aprTable (≤5 points), step, tilt bounds, feeBpsPerYear≤300,
// maxStale, emergencyDelay, feeRecipient
```

## 5. Fonctions externes
- `deposit(Side s, uint256 amount)` : `_sync(msg)` ; `safeTransferFrom` (vérifier le delta de solde) ; `pending += amount` pour le roll courant. *whenNotPaused.*
- `cancelDeposit(Side s, uint256 amount)` : sync ; remboursement immédiat tant que le roll n'a pas eu lieu.
- `requestExit(Side s, uint128 shares)` / `cancelExit(Side s)` : verrouille des shares pour le prochain roll.
- `claim()` : `_sync` des deux côtés puis transfert de `claimable[msg.sender]`. *Jamais bloqué par pause ni oracle.*
- `roll()` : permissionless, `block.timestamp ≥ epochEnd`. Étapes : (0) lire l'oracle, exiger `price>0`, `marketOpen`, `now−updatedAt ≤ maxStale` ; (1) règlement (§2) ; si un bucket tombe à 0 tokens avec des shares, `gen++` et `shares=0` ; (2) sorties ; (3) admissions + mint des shares à `sharesPerToken` (1e18 si bucket vide) ; (4) thermostat, `apr`, `startPrice=P1`, `epochStart=now`, `epochEnd=now+epochDuration`, stocker `results[rollId]`, `rollId++`. Le premier `roll()` initialise.
- `emergencyUnwind()` : permissionless si `now > epochEnd + emergencyDelay` (3 j) et oracle indisponible. Fige l'état : pas de transfert Senior↔Junior, sorties 100 % pour tous, pendings remboursés. Sans oracle.
- Admin (`Ownable2Step`, multisig) : `setAprTable`, `setStep`, `setFee` (≤ 300 bps/an), `setFeeRecipient`, `setMaxStale`, `pause()`/`unpause()` (bloque seulement `deposit`). **L'admin ne peut ni retirer des fonds utilisateurs, ni modifier les paramètres de l'epoch en cours.**
- Vues : `leverage()`, `quoteAdmission(address)`, `positionValue(address)`, `pendingValue(address)`, `fillRate(Side)`, `nextEpochTime()`, `seniorBuffer()`.

**Internes** : `_sync(user)` (applique lazily le dernier `RollResult` : mint shares, refunds, burn/exit tokens → `claimable`), `_settle(P1)`, `_processExits(P1)`, `_processAdmissions(P1)`, `_nextApr(L)`.

## 6. Comptabilité
- Pending d'un utilisateur : au plus **un roll** de retard (sync obligatoire avant toute action). Pas de comptabilité multi-epoch → pas de boucle, pas d'accumulateur complexe.
- Les non-remplis sont **remboursés** (claimable), pas reportés : le report volontaire = bouton UI « claim + redéposer » (un multicall). *Auto-requeue = P2.*
- `gen` : si un bucket est effacé (junior à zéro), les anciens shares sont sans valeur ; le `gen` de l'utilisateur est comparé lors du sync.
- Arrondis : tout vers le bas côté utilisateur ; la poussière reste dans le pool/`unclaimed`.

## 7. Invariants (à tester)
1. `token.balanceOf(pool) ≥ S + J + pendingTotal + unclaimed + feesAccrued`.
2. Règlement : `S_end + J_end + fee == N` (aucune création de tokens).
3. Après admission : `3 ≤ Sv/Jv ≤ 5` **ou** aucune admission n'a eu lieu du côté qui aggraverait le ratio.
4. `fill ∈ [0, 1e18]` ; `Σ remboursements + Σ admis == Σ pending`.
5. `Σ shares utilisateur(gen courant) ≤ bucket.shares`.
6. `_sync` idempotent ; `claim()` ne dépend jamais de l'oracle.
7. L'admin ne peut pas faire baisser `balanceOf(pool)` autrement que par `feesAccrued` ≤ plafond.

## 8. Simulations (prix 100, APR 6 %, frais ignorés)
**Deux utilisateurs.** Alice Senior 8 tokens, Bob Junior 2 tokens (ratio 4 → L=5), epoch 7 j : K = 800 · (1 + 0,06·7/365) = 800,92.
| P1 | Alice (Sr) | Bob (Jr) |
|---|---|---|
| 100 | 8,0092 tokens = 800,92 \$ (+0,115 %) | 1,9908 tokens = 199,08 \$ (−0,46 %) |
| 150 | 5,339 tokens = 800,92 \$ | 4,661 tokens = 699,1 \$ (**+249 %**, ≈ 5×50 %) |
| 50 | 10 tokens = 500 \$ (**−37,5 %**) | 0 (−100 %) |
| 80 | 10 tokens = 800 \$ (−0,1 %, limite du plafond) | 0,0 |

**Cent utilisateurs.** 60 Seniors déposent 24 000 \$, 40 Juniors 4 000 \$ → ratio 6 > 5 : `y = 5·4 000 = 20 000`, `fillS = 83,3 %` (chaque Senior : 83,3 % investi, 16,7 % remboursé), `L = 6`. Le thermostat baisse l'APR de 50 bps → moins de Seniors affluent ; et le Junior est moins cher.

**Capital total 1 000 / 10 000 / 100 000 \$** : mêmes résultats en pourcentage (aucun swap, donc aucun slippage). Coût gas par roll : O(1) quel que soit le nombre d'utilisateurs.

**Déséquilibre 90/10** (900 Sr / 100 Jr) : `y=500`, `fillS=55,6 %`, 400 \$ remboursés. *Inverse 10/90* : `x = S/3` → Junior admis partiellement, reste remboursé.
**Un côté absent** : aucune admission ; tous les pendings sont remboursés ; aucune position n'est ouverte sans contrepartie.
**Chute −50 %** : voir tableau (Senior −37,5 %). Au roll suivant `Jv≈0 → L` énorme : nouveaux Seniors bloqués, nouveaux Juniors admis sans limite ; `gen++` du Junior.
**Hausse +100 %** : L tombe à ~1,7x ; les Juniors sont moins levier ; capacité Senior large → le thermostat monte l'APR pour recréer du levier.
**Sorties massives** : Seniors sortent à 100 % à la NAV (tokens). Juniors : `fillExitJ = (Jv − Sv/5)/demande` : si 8 000 Sr / 2 000 Jr et tout le Junior sort → 20 % servis, 80 % restent. **Limite connue**, documentée dans l'UI.
**Oracle indisponible / marché fermé** : `roll()` revert ; positions inchangées ; après 3 jours `emergencyUnwind()`. Aucune perte attribuée à un prix périmé. Les dividendes et splits B20 sont absorbés par le prix *total-return* ; Chainlink met le feed en pause lors d'une action corporate (🔎), donc le roll attend.
**Solvabilité** : voir invariants 1–2 ; l'équipe n'a aucun passif, aucune promesse en USD n'est libellée hors des tokens du pool.

## 9. Frais
`feeBpsPerYear` (100 bps) prélevé en tokens sur le bucket Junior à chaque roll, jamais sur le principal Senior. À 100 k\$ de TVL cela rapporte ~1 000 \$/an : le modèle économique est **faible** tant que la TVL est petite — l'objectif du concours est la démonstration, pas le revenu.

## 10. Environnement et déploiement
- **Foundry** à jour (`foundryup`), solc 0.8.24+, OZ v5.
- **Tests fork mainnet** : transfert d'un vrai B20 vers un contrat (vérifier politique/whitelist), lecture du feed Chainlink de l'action (adresse depuis Tokenized Stocks API / data.chain.link), roll sur fork. *Si le transfert échoue → le MVP reste sur mocks, la limite est à dire dans la vidéo.*
- **Base Sepolia** : `MockStock` (nom explicite « tNVDA TEST »), `MockAggregator`, `OracleAdapter`, 3 `TranchePool` (`epochDuration = 1 h` pour montrer de vrais rolls dans la démo ; 7 j en config prod). Vérification Basescan.
- **Bot VPS** (Node + viem, ~100 lignes) : (1) pousse le prix réel (API publique) dans `MockAggregator` toutes les minutes et met `marketOpen` selon les horaires NYSE ; (2) appelle `roll()` quand `now ≥ epochEnd` ; (3) alertes. Clé de bot dédiée testnet.
- **Uniswap Sepolia** : optionnel. Les pools sur tokens mock n'existent pas ; en créer un est du temps perdu → utiliser `faucet()`.
- **Frontend** : Next.js + wagmi/viem + RainbowKit (MetaMask + Coinbase Wallet). 3 écrans : *Accueil* (choisir action, deux cartes Earn/Boost avec APR et levier actuels), *Pool* (déposer, curseur de scénario −50 %…+100 %, capital en attente vs investi, taux de remplissage, prochain règlement), *Portefeuille* (positions, retirer, claim). Style minimal Base : bleu `#0052FF`, fond blanc, police sans-serif sobre. Bannière « testnet, non audité, non disponible aux US ».

## 11. Périmètre
**Indispensable (avant le 12/12)** : `TranchePool` complet, oracle mock + adapter, 1–3 actions, bot, front 3 écrans, tests unitaires/fuzz/invariants, déploiement Sepolia, 2+ rolls réels avec dépôts, refunds et sorties, vidéo Loom + post X, README avec limites.
**Facultatif** : Zap Uniswap, auto-requeue, ERC-1155 de position, forced-deleveraging des Seniors, Chainlink Data Streams réel, `emergencyUnwind` UI, build-in-public daily.

## 12. Planning (27 nov → 12 déc 23:59 UTC)
| Jours | Livrable |
|---|---|
| 27–28/11 | `foundryup`, repo, `PayoffMath` + tests chiffrés (§8), post X de lancement |
| 29/11–2/12 | `TranchePool` (dépôts, roll, files), tests unitaires + fuzz |
| 3–4/12 | Invariants, oracle adapter, mocks ; **fork test B20/Chainlink mainnet** |
| 5–6/12 | Bot VPS, déploiement Sepolia, premiers rolls |
| 6–9/12 | Frontend (3 écrans) |
| 9–10/12 | Rolls réels avec 10+ portefeuilles testeurs, correctifs |
| 11/12 | Vidéo, README, formulaire |
| 12/12 | Marge. Soumission avant 23:59 UTC (viser midi) |

## 13. Risques
Réglementaires (précédent SmartAlpha ; géoblocage US), B20 freeze/seize, path dependence, 2Factor ajoute des actions, junior bloqué, oracle de test centralisé (assumé testnet), ne pas prétendre « audité ».
