# 01 — Recherche stratégique : Stocks Maxxing × produits structurés

> **Statut des sources.** ✅ = lu directement (page officielle, GitHub, RPC Base). 🔎 = synthèse de moteur de recherche (liens de redirection, non primaires). ❓ = connaissance générale, non revérifiée dans cette session.
> Je n'ai **pas** lu la doc de Tranchess, f(x), Buttonwood, Strata, Risk Protocol, DIVA, Hegic, Pendle, Opyn, Panoptic, GammaSwap ni Notional : leurs lignes ci-dessous sont ❓/🔎 et à vérifier avant toute affirmation publique.

## 0. Corrections de mes réponses précédentes

| Ce que j'avais dit | Réalité vérifiée |
|---|---|
| Deadline 5 décembre | ✅ **12 décembre 2026, 23:59 UTC** (https://www.base.org/stocksmaxxing). Mon chiffre venait d'une synthèse web erronée. |
| Barème 50 % traction / 25 / 25 | ❌ **Non confirmé.** Le règlement (https://www.base.org/stocksmaxxing/rules, §7) dit : critères de la *Quest Page*, pondérés également sauf indication. Je n'ai pas trouvé de pondération sur la page. |
| « Testnet probablement pénalisé » | ❌ Faux : le règlement (§5) dit « *Testnet Submissions will not be judged less favorably because they were built on testnet.* » |
| Adresse Uniswap v4 PoolManager Sepolia `0x4985…2b2b` (synthèse web) | ❌ **C'est l'adresse Base mainnet** : `eth_getCode` = 0 octet sur Sepolia, 24 009 octets sur mainnet. Ne pas l'utiliser sur Sepolia. |

## 1. Faits vérifiés sur la compétition ✅

- Période : 5 nov → 12 déc 2026. Track **Programmable Stock Markets : 23 000 \$**, « net-new stock market primitives, e.g. custom portfolios, indexes, **structured products**, financing tools, prediction markets, market infrastructure », 4 partenaires (non nommés par track sur la page ; partenaires globaux : o1 Exchange, Bankr, Stonks Exchange, BaseStonk, Feel.cash, Hydropump by Hydrex, Clanker, Sento).
- Soumission : **vidéo démo (Loom) postée sur X taguant @buildonbase** + formulaire avant 23:59 UTC le 12/12. Prix payés en USDC sur Base.
- Équipes ≤ 5 personnes. Pas de capital/achat requis pour participer.
- **Les projets qui permettent le trading pour des utilisateurs US ne sont pas éligibles** (FAQ). Le règlement exige la conformité aux lois sur valeurs mobilières, dérivés, etc. (§6), et interdit de prétendre donner des droits dans la société sous-jacente.
- Il faut décrire dans le formulaire **ce qui a été construit pendant la période**.
- Un build-in-public award de 6 000 \$ existe (posts X réguliers taguant @buildonbase).
- Ressources officielles : « Tokenized Stocks API » (contrats, supply, multiplicateurs, valeurs de référence), « Integrate tokenized stocks », Builder Codes.

## 2. Infrastructure

| Élément | État | Source |
|---|---|---|
| B20 | Standard natif Base : ERC-20 + politiques de conformité (whitelist, juridiction, freeze/seize). **Soldes inchangés lors des dividendes/splits : un multiplicateur change la valeur par token.** Réservé aux investisseurs non-US éligibles. | 🔎 base.org / binance |
| Précompiles B20 annoncées : Factory `0xB20f…0000`, Activation `0x8453…0001`, Policy `0x8453…0002` | `eth_getCode` : Factory = 0 octet sur Sepolia **et** mainnet ; Policy = 1 octet des deux côtés. **Présence réelle de B20 sur Sepolia non confirmée** → ne pas en dépendre pour la démo. | ✅ RPC |
| Chainlink actions tokenisées | 🔎 Feeds V3 (`latestRoundData`) en *total return value* (prix × multiplicateur) ; Data Streams schéma « Tokenized Asset » avec `marketStatus`, `currentMultiplier`, `newMultiplier`. Adresses des feeds actions Base **à lire dans data.chain.link / Tokenized Stocks API**. | 🔎 chain.link |
| Chainlink Sepolia | Feed ETH/USD `0x4aDC…7cb1` existe sur Sepolia (9 571 octets). **Aucune preuve de feed actions sur Sepolia** → oracle mock synchronisé par bot VPS. | ✅ RPC |
| Uniswap v3 Base Sepolia | Factory `0x4752…aD24`, SwapRouter02 `0x94cC…2bc4`, UniversalRouter `0x492E…4104` : code présent sur Sepolia. | ✅ RPC |
| Foundry local | `forge 0.3.0` (déc. 2024) : **faire `foundryup`**. | ✅ |

## 3. Protocoles étudiés

| Protocole | Mécanisme | Déploiement / usage | Audit / licence | Verdict pour nous |
|---|---|---|---|---|
| **BarnBridge SmartAlpha** | Un seul actif sous-jacent ; tranches Senior/Junior ; **epochs** avec **files d'attente d'entrée/sortie** (`depositJunior`, `redeemJuniorTokens`, `exitSenior`, `advanceEpoch`…). | ✅ repo : Apache-2.0, dernier push juin 2022, 3 étoiles, `SmartAlpha.sol` ≈ 25 Ko. 🔎 arrêté en 2023 suite à une action de la SEC (valeurs mobilières non enregistrées) ; audits OZ/PeckShield/Quantstamp ❓. | Apache-2.0 | **Meilleur patron** (file d'attente par epoch). **Signal réglementaire** à prendre au sérieux. |
| **2Factor** | Tranches perpétuelles Sr/Jr sur cbBTC ; perpétuité par **rotation hebdomadaire** de tranches à terme ; **taux de financement bidirectionnel** entre les deux côtés (Δb = (Sr − r_t·Jr)/(r_t+1), lissé par c) ; junior ~1,33x. | ✅ primer : « **Live on BASE — Capped liquidity Beta** », cbBTC-Sr/Jr. Extension aux actions : 🔎 évoquée, non déployée à ma connaissance. | non vérifié | **Concurrent direct n°1 sur Base** et source d'idée pour le funding. Leur perpétuel est complexe (rotation de vintages). |
| Tranchess | QUEEN/BISHOP/ROOK, création/rachat de paires, rebalancing quotidien. | 🔎 BNB Chain, TVL passée en dizaines/centaines de M\$ ; ✅ repo GPL-3.0 actif (2026-06). | 🔎 PeckShield, CertiK | **GPL-3.0 : incompatible avec reuse de code** sans licence compatible. Sortie dépend d'un AMM secondaire. |
| f(x) Protocol | fToken stable + xToken à levier avec rebalance/liquidation. | ❓ | ❓ | Trop de mécanique (liquidation, stability pool). Éliminé. |
| Buttonwood / SPOT | Tranches rebasing d'AMPL. | ❓ faible usage | ❓ | Rebasing incompatible, éliminé. |
| Strata | Tranches de **rendement** (USDe). | 🔎 | 🔎 | Tranche le rendement, pas le prix. Non transposable (actions sans rendement). |
| DIVA | Contrats de payoff linéaire/capé collatéralisés, tokens long/short. | ❓ | ❓ | Moteur générique proche de notre formule ; mais exige matching/pool de liquidité par contrat. |
| Hegic | Options peer-to-pool, LP contreparties. | ❓ LP exposés à l'anti-sélection | ❓ | Besoin de LP profonds. Éliminé. |
| Ribbon / Opyn (DOV) | Vaults covered-call qui vendent les options par enchère à des market makers. | ❓ | ❓ | **Dépend de market makers professionnels** : contraire à la contrainte. |
| Squeeth / Panoptic / GammaSwap | Perps de puissance / options perpétuelles via LP / gamma. | ❓ | ❓ | LP, liquidations, complexité. Éliminés. |
| Pendle / Notional | Séparation principal/rendement + AMM. | ❓ | ❓ | Actions sans rendement ; éliminé. |

## 4. Finance traditionnelle : qui porte la contrepartie ?

| Produit | Qui fournit la contrepartie ? | Autofinancé par les investisseurs ? |
|---|---|---|
| **Split Share Corporation (TSX)** | Les classes *Preferred* et *Class A* partagent un même portefeuille d'actions, durée de vie définie. 🔎 ~30 sociétés. | **Oui**, mutualisé. Liquidité secondaire par market makers de la bourse. |
| Fonds multi-classes ouvert (NAV) | Souscription/rachat à la valeur liquidative aux dates fixées. | **Oui**. C'est le mécanisme « file d'attente + NAV » (celui de SmartAlpha). |
| ETF/ETN à levier (single-stock, reset quotidien) | Swaps de la banque émettrice. ❓ | Non (bilan de banque). Demande retail massive ❓. |
| ETF covered-call (JEPI/JEPQ) | Banques via ELN. 🔎 ~46 Md\$ / ~42 Md\$ | Non. |
| Reverse convertibles / certificats (SIX, Vontobel, SocGen, UBS…) | L'émetteur se couvre sur son bilan et fait le market making. 🔎 ~56 Md CHF/trimestre en Suisse. | **Non**. |
| Autocallables, principal protégé, VIX ETN | Émetteur. | **Non**. |

**Conclusion.** Les deux seuls mécanismes autofinancés sont (a) la Split Share Corp et (b) le fonds ouvert multi-classes avec file d'attente à la NAV. Notre produit fusionne les deux.

## 5. Dix-sept concepts, scores (mes jugements, /10)

Pondération demandée : matching 25 %, simplicité dev 20 %, faible besoin de liquidité 20 %, différenciation 15 %, simplicité d'usage 10 %, demande démontrée 10 %. Aucun besoin de capital propre n'est éliminatoire (tous les retenus passent).

| # | Concept | Éliminé ? |
|---|---|---|
| 1 | **Pool de tranches perpétuel en nature, epochs hebdo, files d'attente (SmartAlpha + 2Factor)** | — |
| 2 | Split à terme fixe en USDC avec achat via Kyber | — |
| 3 | Paires de tokens créées/rachetées + AMM (Tranchess) | — |
| 4 | Covered-call pool (détenteurs ↔ acheteurs de calls) | — |
| 5 | Peer-to-pool options (Hegic) | LP, anti-sélection |
| 6 | Pool de payoffs (DIVA) | — |
| 7 | f(x) / stable+levier avec liquidation | Liquidation |
| 8 | Rebasing tranches (Buttonwood) | Rebase |
| 9 | Tranches de rendement (Strata/Risk) | Pas de rendement action |
| 10 | Principal/yield tokens (Pendle/Notional) | Idem |
| 11 | Power perps / perpetual options / gamma | LP + complexité |
| 12 | DOV avec enchères MM (Ribbon) | Market maker |
| 13 | Autocallables / principal protégé | Bilan d'émetteur |
| 14 | Dual investment (Binance) | Market maker |
| 15 | Discount / certificats capés | Demande des détenteurs trop faible |
| 16 | Protection (put pool) | Idem |
| 17 | Produits de volatilité | Émetteur/MM |

### Top 5

| Critère (poids) | **1. Pool en nature perpétuel** | 2. Split USDC à terme | 4. Covered-call pool | 3. Paires + AMM | 5. Peer-to-pool |
|---|---|---|---|---|---|
| Matching (25) | 9 | 6 | 4 | 5 | 7 |
| Dev simple (20) | 8 | 6 | 6 | 4 | 3 |
| Faible liquidité (20) | 9 | 6 | 3 | 4 | 3 |
| Différenciation Base (15) | 8 | 7 | 6 | 6 | 5 |
| Simplicité d'usage (10) | 7 | 7 | 8 | 5 | 4 |
| Demande démontrée (10) | 6 | 6 | 8 | 7 | 7 |
| **Total** | **8,15** | 6,25 | 5,30 | 4,95 | 4,80 |

## 6. Décision

**Split Stocks est conservé, mais transformé** :
1. **En nature, pas en USDC.** Les deux tranches déposent le *token de l'action* (B20). Le cœur n'a donc **aucun swap, aucun slippage, aucun Kyber**. L'achat USDC→action reste un zap optionnel, côté utilisateur.
2. **Perpétuel via epochs et files d'attente à la NAV** (patron SmartAlpha). On dépose une fois ; la position se renouvelle seule ; on sort à la fin d'un epoch.
3. **Taux senior défini par le ratio réel + thermostat de financement** inspiré de 2Factor (mais en deux lignes de code, sans rotation de vintages).

### Faiblesses honnêtes (à ne pas cacher)
- **Demande côté Senior** : sur 1 semaine, le rendement « juste » est ≈ taux sans risque (~4–5 % APR) ; le Senior ne vaut le coup que si le *financement payé par les Juniors* est > Aave, d'où le thermostat. Un Senior en nature est un détenteur d'action qui **échange tout son potentiel de hausse contre un dollar protégé + APR**. Cible étroite : détenteurs de B20 non-US.
- **Path dependence** : après −50 %, le Junior est quasi nul et le levier explose ; après +100 %, le levier tombe à ~1,7x. Géré par la file d'attente (voir spec), pas supprimé.
- **Sortie Junior bloquée** si les Seniors restent et qu'aucun nouveau Junior n'entre (cap de ratio). À documenter dans l'UI.
- **Risque réglementaire** (précédent SmartAlpha/SEC).
- **Concurrence 2Factor** : si elle ajoute des actions, la différenciation tient à (i) règlement en nature sans swap, (ii) levier 4–6x, (iii) actions B20 natives Base.
- **B20 freeze/seize** : l'émetteur peut geler des tokens détenus par le vault → risque non maîtrisable, à divulguer.
