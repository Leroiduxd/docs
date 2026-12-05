# 03 — Prompts Antigravity

## Prompt maître (à coller en premier, puis garder en contexte)

```
Tu construis "Stock Tranche Pool", un prototype Solidity/Foundry + Next.js + bot Node pour la compétition Stocks Maxxing (Base). 
Lis docs/01_RESEARCH.md et docs/02_SPEC.md : c'est la source de vérité. Ne dévie pas de la spec sans me le signaler.

RÈGLES NON NÉGOCIABLES
- Aucun capital propre, aucun market maker, aucune liquidation, aucune boucle sur les utilisateurs.
- Cœur 100 % en nature (token de l'action), pas de swap dans TranchePool.
- Minimum de code : TranchePool.sol + OracleAdapter.sol. OpenZeppelin v5 pour le reste. Aucun code GPL.
- Sécurité : ReentrancyGuard, SafeERC20, vérification du delta de solde, mulDiv partout, arrondis en faveur du pool, pas de transfert pendant les calculs.
- Tests d'abord pour la math (docs/02_SPEC.md §8), puis fuzz, puis invariants (§7).
- Tout est prototype testnet NON AUDITÉ : jamais d'affirmation "audité" ou "prêt pour fonds réels" dans le code, l'UI, le README.
- Vérifie chaque adresse avec `cast code` avant de l'utiliser. Ne jamais inventer une adresse.
- Après chaque étape : `forge build && forge test` (ou `pnpm build`) doivent passer, puis résume en 5 lignes ce qui reste.
- Si un point de la spec est ambigu ou impossible (ex. B20 non transférable), arrête-toi et pose la question.
```

## Prompts successifs

**P0 — Environnement**
```
Mets à jour Foundry (foundryup), initialise le repo (forge init, OZ v5 via forge install, remappings), crée l'arborescence : src/, src/interfaces/, src/periphery/, test/, test/mocks/, script/, bot/, web/, docs/. Ajoute CI GitHub Actions (forge fmt --check, forge test). Ne code pas encore de logique.
```
**P1 — Math pure**
```
Implémente src/PayoffMath.sol (library internal pure) : settle(S,J,P0,P1,aprBps,dt,feeBpsPerYear) -> (S_end,J_end,fee) ; admission(S0v,J0v,pS,pJ) -> (x,y) ; exitCap(Sv,Jv,reqV) -> fill. Utilise Math.mulDiv. Écris test/PayoffMath.t.sol avec les cas chiffrés de 02_SPEC §8 (P1=100,150,50,80 ; 60 seniors/40 juniors ; 90/10 ; côté absent), plus fuzz : S_end+J_end+fee==N, bande 3<=Sv/Jv<=5 respectée, fills dans [0,1e18].
```
**P2 — Oracle et mocks**
```
Crée IOracle, OracleAdapter (AggregatorV3 -> price WAD, updatedAt, marketOpen ; revert si answer<=0), et test/mocks/MockStock.sol (ERC20 "tNVDA TEST", faucet() 1000 tokens/24h/adresse) et MockAggregator.sol (updateAnswer, setMarketOpen). Tests unitaires. 
```
**P3 — TranchePool**
```
Implémente src/TranchePool.sol selon 02_SPEC §4-6 : deposit, cancelDeposit, requestExit, cancelExit, claim, roll, emergencyUnwind, admin borné, vues. Réutilise PayoffMath. _sync(user) applique le dernier RollResult. gen pour bucket effacé. Pas de factory. Events complets. Commente en NatSpec les invariants.
```
**P4 — Tests complets**
```
Écris test/TranchePool.t.sol (scénarios : 2 utilisateurs, 100 utilisateurs, 90/10, côté absent, -50 %, +100 %, sorties massives, oracle périmé, marché fermé, pause, emergencyUnwind, admin ne peut pas retirer), test/TranchePool.fuzz.t.sol, et test/TranchePool.invariant.t.sol avec un handler (dépôts, retraits, rolls avec prix aléatoires) vérifiant les 7 invariants de la spec. Corrige les bugs trouvés.
```
**P5 — Fork mainnet**
```
Crée test/fork/B20Fork.t.sol (fork Base mainnet via env RPC). Récupère l'adresse réelle d'un B20 (NVDAc) et du feed Chainlink depuis la Tokenized Stocks API de Base / data.chain.link ; si introuvable, arrête-toi et demande-moi. Teste : un contrat peut-il recevoir/transférer le B20 (politique de conformité) ? lecture du feed, fraîcheur, valeur du multiplicateur. Documente les résultats dans docs/FORK_RESULTS.md, y compris les échecs.
```
**P6 — Déploiement Sepolia**
```
Écris script/Deploy.s.sol (Foundry) : 3 MockStock (tNVDA, tTSLA, tAAPL), MockAggregator + OracleAdapter par action, 3 TranchePool (epochDuration=1h, apr table de la spec). Écris les adresses dans deployments/base-sepolia.json. Vérifie sur Basescan. Ne commit jamais de clé privée ; utilise des variables d'environnement et un keystore.
```
**P7 — Bot VPS**
```
Crée bot/ (Node + viem, TypeScript) : toutes les 60 s récupère le prix réel de chaque action (API publique gratuite, avec fallback), appelle MockAggregator.updateAnswer, positionne marketOpen selon les horaires NYSE, et appelle roll() de chaque pool quand now>=epochEnd. Logs JSON, retries, Dockerfile, systemd unit, .env.example. Clé testnet dédiée.
```
**P8 — Frontend**
```
Crée web/ (Next.js, wagmi/viem, RainbowKit : MetaMask + Coinbase Wallet, réseau Base Sepolia). 3 écrans : Accueil, Pool (déposer Earn/Boost, curseur de scénario -50 % à +100 % avec payoffs calculés via les mêmes formules, barre de remplissage, capital en attente vs investi, prochain règlement, levier actuel, buffer Senior), Portefeuille (positions, requestExit, claim, claim+redéposer). Style minimal Base : bleu #0052FF, blanc, très peu de texte, aucun jargon (Earn/Boost). Bandeaux permanents : "Testnet - non audité - non disponible aux États-Unis". Aucune mention d'audit.
```
**P9 — Intégration et démo**
```
Écris scripts/demo.ts qui simule 12 portefeuilles testeurs (dépôts Earn/Boost, un déséquilibre volontaire, une sortie, un claim) et vérifie à chaque roll les invariants hors-chaîne. Produis docs/DEMO_CHECKLIST.md : suite exacte des actions à montrer dans la vidéo de 45 s (déposer, voir le remplissage partiel, attendre le roll, voir le remboursement, voir les scénarios).
```
**P10 — Soumission**
```
Rédige README.md (anglais) : problème, fonctionnement en 3 phrases, schéma, "what was built during the quest period", risques et limites (non audité, testnet, B20 freeze/seize, junior exit cap, centralisation de l'oracle de test, précédent réglementaire SmartAlpha), instructions de lancement. Prépare le texte du post X (taguer @buildonbase) et du formulaire. N'écris aucune affirmation non vérifiée.
```

## Script vidéo (≈ 45 s)
1. « Hold stocks on Base? Choose: **Earn** a protected dollar value plus ~6 % APR, or **Boost** ~5x exposure with no liquidation. » (0–8 s)
2. Connexion Coinbase Wallet, dépôt Earn de 8 tNVDA et Boost de 2 tNVDA depuis deux comptes. (8–20 s)
3. Barre de remplissage, ratio, levier estimé. (20–28 s)
4. Roll (epoch de test 1 h, bot) : positions actualisées, remboursement d'un excédent. (28–38 s)
5. Curseur de scénarios (+50 % / −50 %). Bandeau « testnet, non audité ». (38–45 s)
