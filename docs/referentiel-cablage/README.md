# Référentiel de câblage des régies

Ce dossier décrit **comment le matériel se câble** : quels ports parlent à quels ports, combien de canaux passent, qui donne l'horloge, quels câbles et quels convertisseurs il faut. Il sert de base au futur vérificateur de câblage de Patch Live (étape 2) : l'appli pourra dire « ça ne marchera pas », « il manque ceci » et « voici ce qu'il faut emporter ».

Version du 05/12/2026. À relire et corriger avec Eddy (voir [questions.md](questions.md)).

## Ce qu'il y a dedans

| Fichier | Contenu |
|---|---|
| [donnees/protocoles.json](donnees/protocoles.json) | Les transports (Optocore, MADI, Dante, AES50, HyperMAC, AES3, word clock, SoundGrid, AVB, analogique, antennes), les câbles, les convertisseurs, et toutes les sources |
| [donnees/appareils.json](donnees/appareils.json) | 33 appareils ou familles du parc : ports, connecteurs, sens, canaux à 48 / 96 kHz, horloge, ID de loop, lien avec la clé de l'appli |
| [donnees/regles.json](donnees/regles.json) | 49 règles numérotées (H horloge, F fréquence, C capacité, L liaison, M ce qu'il faut, E habitudes d'Eddy), avec gravité, source et ce que l'appli vérifie déjà |
| [regies-types.md](regies-types.md) | Les régies réelles d'Eddy, relues dans ses dossiers, et ce qu'on en apprend |
| [questions.md](questions.md) | Les points à faire trancher par Eddy, une seule fois |
| [verifier.mjs](verifier.mjs) | Petit contrôle de cohérence des fichiers (`node docs/referentiel-cablage/verifier.mjs`) |

## Comment lire le statut

Chaque fait porte un statut :

- **v — vérifié** : lu sur une fiche ou un manuel du fabricant, source citée.
- **a — repris de l'appli** : déjà vérifié dans un fil précédent et écrit dans le code de Patch Live.
- **d — déduit** : connaissance du métier ou lu dans les dossiers d'Eddy, à confirmer.
- **q — question** : posé à Eddy dans [questions.md](questions.md).

Quand Eddy tranche une question, sa réponse est écrite dans [questions.md](questions.md) et dans le champ `eddy` de la règle ou de l'appareil concerné. Les 10 questions ont reçu une réponse le 05/12/2026.

## L'essentiel, en clair

### 1. L'horloge : un seul chef par domaine

Tout ce qui échange de l'audio numérique doit battre au même rythme. Il faut **un seul maître** par domaine d'horloge, les autres suivent.

- **Loop Optocore DiGiCo** : les consoles sont en « Audio Sync = Optocore » et l'appareil d'**ID le plus bas** est maître. Un word clock branché sur un SD-Rack en fait le maître ; une console réglée en Word Clock passe devant.
- **AES50 et HyperMAC** portent l'horloge dans le câble : le DL431 se cale tout seul sur la console.
- **MADI** ne porte pas d'horloge fiable : l'appareil qui reçoit se cale sur un word clock (ou sait se caler sur le MADI entrant).
- **AES3** : on peut se caler sur un flux ; dès qu'il y en a plusieurs, word clock commun.
- **Dante** a sa propre horloge réseau (un leader). La carte Dante d'un récepteur HF a son horloge à elle, distincte du récepteur.
- **Convertisseur de fréquence (SRC/ASRC)** : il sépare deux domaines. Le DN9650 en a un (64 canaux), la carte DMI-AES aussi en entrée.

### 2. La fréquence : 96 kHz divise par deux

| Liaison | 48 kHz | 96 kHz |
|---|---|---|
| Loop Optocore DiGiCo (in + out) | 504 | 504 |
| MADI (un port) | 64 (56) | 32 (28) |
| AES50 (un port) | 48 | 24 |
| HyperMAC | 384 | 192 |
| Carte DMI-DANTE | 64 | 32 |
| Carte DMI-DANTE64@96 | 64 | 64 |
| Bus M8 mode DiGiCo | 128 | 64 |
| Base Spectera (par interface) | 32 | 32 |

Les deux bouts d'une liaison tournent à la même fréquence, sauf convertisseur entre les deux. Pour sortir du 48 kHz d'un système à 96 kHz : sortie MADI rééchantillonnée du SD-Rack, ou un MADI.SRC.

### 3. La loop Optocore DiGiCo

- 504 canaux par loop (entrées + sorties des appareils, Opto Send compris), à 48 comme à 96 kHz. SD7 / Quantum 7 : 2 loops.
- Consoles : ID 1 à 10 (10 moteurs au plus). Racks : ID 11 à 24 (14 au plus). Un rack entre 1 et 10 ne marche pas sur la loop.
- Fibre multimode 50/125 (OM2 minimum, jamais OM1) : environ **350 m d'appareil à appareil en 2G**. Au-delà, monomode.
- HMA = connecteur de tournée (sans contact). Budget : 7,5 dB de pertes au pire entre deux nœuds ; un panneau de raccordement ajoute 4 connexions.

### 4. Les câbles

| Protocole | Câble | Longueur |
|---|---|---|
| Optocore | fibre multimode (HMA, opticalCON, LC) | ≈ 350 m par saut en 2G |
| MADI | 2 coax BNC 75 Ω (un par sens) ou fibre duplex SC/LC | ≈ 100 m coax, 2 km fibre multimode |
| Dante, SoundGrid, AVB | Cat5e / Cat6 | 100 m ; au-delà, SFP + fibre |
| AES50 | Cat5e **blindé**, point à point, jamais dans un switch | 100 m |
| HyperMAC | Cat5e ou fibre OM2 | 100 m / 500 m |
| AES3 | XLR 110 Ω (2 canaux) ou BNC 75 Ω | — |
| Word clock | BNC 75 Ω, terminaison en bout de chaîne | — |
| Antennes HF | coax **50 Ω** (BNC, N), RG8 / RG213 en long | — |
| Antennes Spectera | Cat5e S/UTP avec PoE | 100 m |

### 5. Dante

Primaire et secondaire sur **deux switches séparés**, jamais reliés. Un appareil non redondant va sur le primaire. Switch administrable, gigabit entre switches, QoS DSCP, Energy Efficient Ethernet coupé.

### 6. Les ponts entre formats

| De → vers | Appareils |
|---|---|
| Optocore → MADI | DD4MR-FX, M8, Orange Box + DMI-OPTO, SD-Rack |
| MADI → Dante | Orange Box, EXBOX.MD, DN9650 + module, DAD Core 256 |
| AES50 → MADI / Dante | DN9650 |
| HyperMAC → AES50 | DN9680, AS 80 |
| MADI coax → optique | Opti-Coax, SPLIT.CONVERTER, MADI Bridge |
| MADI 96 → 48 kHz | MADI.SRC, sortie rééchantillonnée du SD-Rack |
| MADI → ordinateur | MADIface, DiGiGrid MGB, Core 256 |

### 7. Secteur et multipaires (Best Audio)

- **Secteur** : un câble 63T (P17 63 A tétra) alimente la PS63T (PS63T432T : 4 × 32 A tétra, 3 × 32 A mono, 3 × PC16). Les 32 A vont sur l'arrivée d'une plaque (PS32T, PS32M…) dans les racks, et les appareils se branchent sur les 16 A des plaques. Plaques rackées, prises en façade. Pas de partie modulaire. Un tétra ne va que sur un tétra de même intensité.
- **20H** : 20 paires à masse commune (standard Dispatch) sur Harting 40 points. Le câble 20H est femelle aux deux bouts ; boîtier B20, plaques P20 / PA20 / SPLIT20 et épanouis E20 sont mâles.
- **SPLIT20** (2 U) : 3 Link en parallèle avant les transformateurs d'isolement Jensen, 2 Out après transfo.
- Dans l'appli, chaque plaque posée dans un plan de rack devient un appareil du **Synoptique** avec ses prises en façade (pas de face arrière). L'alimentation (plaques 100 % secteur et câbles Secteur) est cachée par défaut ; le bouton « Secteur » la montre.

## Ce que l'appli vérifie déjà

L'appli contrôle déjà : le maître de chaque loop et les sources d'horloge (tableau Horloge du synoptique), la capacité de la loop, les canaux qui disparaissent en passant à 96 kHz, le bus du M8, les ressources Spectera et le MADI > 32 vers une base. La colonne « appli » de [regles.json](donnees/regles.json) dit, règle par règle, ce qui est fait et ce qui reste à faire.

## Sources

Toutes les sources sont listées dans [protocoles.json](donnees/protocoles.json) (`sources`), avec leur lien. Principales : manuel DiGiCo SD (annexes Optocore et Audio Sync), bulletin DiGiCo TB 101 (fibre), fiches DiGiCo SD-Rack et Orange Box, fiche Optocore DD4MR-FX, AES10 (MADI) et AES50, fiches Midas DL431 et Klark Teknik DN9650, Sennheiser Spectera et Digital 6000, Shure AD4Q et PSM 1000, Audinate (switches Dante).
