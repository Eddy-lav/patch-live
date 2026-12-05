# Les régies réelles d'Eddy, et ce qu'on en apprend

Relu le 05/12/2026 dans les dossiers Dropbox d'Eddy (listes de matériel, patchs, synoptiques, devis de prestataire). Les noms des personnes et les prix ne sont pas repris ici.

## Tournée 2027 (télé-crochet) — DiGiCo, Optocore 96 kHz, Spectera

**Ce qui est câblé**

- Console FOH Quantum 338 et console monitor Quantum (638 ou 7), toutes deux sur **une loop Optocore à 96 kHz**.
- Plateau : un SD-Rack (ID 11) avec 7 cartes d'entrée et 4 de sortie en 32 bits.
- Rack monitor : DD4MR-FX (ID 14, séquences, 2 MADI BNC), deux Orange Box (DMI Optocore + DMI MADI BNC ; DMI Optocore + DMI Dante 64@96), deux M8 (ID 15 HF, ID 16 effets + AVBx7), deux switches Dante (primaire et secondaire), un switch pour le contrôle HF.
- HF : 4 bases Spectera (3 + 1 de secours), **une carte MADI BNC et une fibre par base**, chacune sur son port MADI du M8 HF.
- FOH : serveur Waves Extreme sur le port Waves de la console (64 canaux), Mac de defeedback sur le port MADI 1 par une MADIface USB (32 canaux), serveur de réverbes sur la carte DMI Dante 64@96, Mac de virtual soundcheck sur les ports MADI 3 à 6.
- Tableau « Loop » du dossier : SD-Rack 56 in / 16 out, DD4MR 32 / 40, M8 HF 64 / 64, M8 FX 64 / 64, Opto Send MON 16 / 0, Opto Send FOH 16 / 0 : **432 sur 504**, reste 72.

**Ce qu'on en apprend** : règles C1, C5, C6, E1, E2, E3, M2 de [regles.json](donnees/regles.json). Le comptage de la loop d'Eddy est exactement le mode DiGiCo de l'appli (entrées + sorties, Opto Send compris, plafond 504).

## Tournée 2026 (artiste) — FOH Midas, monitor DiGiCo

**Ce qui est câblé** (synoptique de l'appli)

- FOH : console Midas → **AS 80** (HyperMAC redondant) → **DN9680** → trois **DL431** en AES50.
- Pont vers le monitor : **DN9650** (port AES50 A depuis le DN9680, module MADI vers la console monitor).
- Monitor : Quantum 7 sur la loop Optocore à 48 kHz avec deux SD-Racks (ID 11, 12) et un M8 (ID 13).
- Locaux AES de la console monitor : 4 × M6000, Eclipse, M7 en AES.
- HF : P10T vers trois PA821A, EM 6000, AD4Q / AD4D, réseau de contrôle HF à part (adresses par marque).
- Liaisons plateau (synoptique papier) : fibre + AES50 + 32M + etherCON vers la batterie, 12N et 20H vers les multis jardin / cour, PC16 et Powercon pour le courant.

**Ce qu'on en apprend** : deux mondes d'horloge (AES50/HyperMAC côté FOH, Optocore côté monitor) reliés par le DN9650, dont l'ASRC sépare les deux domaines (règle H11, capacité C7). Le tableau Horloge de l'appli signale déjà que la console FOH en « interne » parle à l'AS 80, et que les DL431 attendent une horloge AES50 : c'est juste, le DL431 se cale sur l'AES50 (H9). Loop réglée à 512 dans ce dossier alors que DiGiCo donne 504 (question Q1).

## Zénith / Arena 2023 — deux Quantum 338, SD12, Quantum 7, double fréquence

- Loop Optocore : Q338 FOH (ID 1), Q338 MON (ID 2 ou 3), SD12 prémix (ID 9), Quantum 7 MON (ID 5-7), SD-Racks 1.11, 1.12, 1.14, 1.15 et un SD-Mini Rack 1.13. Chaque appareil porte un port A et un port B sur le synoptique.
- Enregistrement : 64 pistes à 48 kHz sur un port, 128 pistes à 96 kHz sur un autre, loop « OPTOCORE – 96 kHz », MADI pour l'interface des micros d'ambiance.

**Ce qu'on en apprend** : la notation « 1.11 » (loop 1, ID 11) ; une console à deux moteurs prend deux ID qui se suivent (C2) ; une captation à 48 kHz sort d'un système à 96 kHz (F3).

## Stade 2026 (devis de prestataire) — SSL FOH, DiGiCo monitor

- FOH : deux SSL L550 Plus, stage racks ML32.32 en MADI via un concentrateur Blacklight II.
- Monitor : deux Quantum 852 et une Quantum 7, cartes DMI-DANTE64@96, une fibre SmartBeam QUAD de 20 m par console, 3 fibres QUAD de 200 m vers la TV.
- Ponts : EXBOX.MD (MADI ↔ Dante), SPLIT.CONVERTER, Opti-Coax (MADI coax ↔ optique), MADI Bridge, MADI.SRC (réseau TC), DD4MR-FX.
- Réseau : switches GS724T avec tiroirs SFP 1000BASE-SX multimode LC, épanouis QUAD → 4 × LC, switches GS108 certifiés SoundGrid pour les serveurs Waves.
- HF : AD4Q en Dante, EM 6000 Dante, EW-DX EM 4 Dante, MTK952 / MTK982 avec combineurs CSI16T, RF sur fibre (MFL), câbles d'antenne RG8 / RG213.

**Ce qu'on en apprend** : les liens entre régies se font en fibre multibrins (QUAD) qui s'épanouit selon l'usage (loop, MADI, réseau) ; les switches audio sont doublés ; les serveurs Waves ont leur propre switch (règles L8, L9, M2, M3).

## Événement (2026) — petit système sur Cat5

- Une seule « liaison Cat 5 » entre plateau et régie, entrées 1-23, sorties 1-16 + 1-7.

**Ce qu'on en apprend** : un petit système réseau tient sur un câble ; la limite de 100 m du cuivre s'applique (L6).
