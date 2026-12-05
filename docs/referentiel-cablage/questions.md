# Questions pour Eddy

Chaque question se pose une seule fois. Quand Eddy répond, la réponse s'écrit ici et dans le fichier de données concerné, et la règle passe en statut « v » (source : Eddy).

| N° | Question | Pourquoi | Ce que propose le référentiel | Réponse d'Eddy |
|---|---|---|---|---|
| Q1 | La capacité d'une loop DiGiCo, c'est bien **504** chez toi ? Le dossier DH 2026 est réglé à 512. | Le manuel DiGiCo dit 504 à 48 comme à 96 kHz ; ton dossier Star Ac compte sur 504. | 504 par défaut pour une loop DiGiCo (règle C1). | **Oui (05/12)** : 504 par défaut pour les nouveaux dossiers et nouvelles loops. Le 512 de DH venait de l'ancien défaut de l'appli. |
| Q2 | Le **DL431** n'a pas de retours console (ses sorties sont des splits des 24 entrées). L'appli lui donne 8 sorties par défaut. Je les retire ? D'où viennent tes retours côté Midas (DL451, DL251…) ? | Fiche Midas DL431. | DL431 = 24 entrées, 0 sortie console. | **Oui (05/12)** : 24 entrées, 0 sortie. Fait dans l'appli. |
| Q3 | Tu fermes toujours la loop en anneau (B du dernier vers A du premier) ? | Pour qu'une coupure de fibre ne coupe pas le son. | Alerte si la loop est ouverte (règle L4). | |
| Q4 | Quelles fibres pour tes loops : HMA, opticalCON QUAD / SmartBeam, LC ? Quelles longueurs maximum sur tes plus grands sites ? | DiGiCo 2G multimode = environ 350 m par saut. | Saisir type et longueur par liaison, alerte au-delà de 350 m (L2, L3). | |
| Q5 | Quand le FOH est en Midas (AES50/HyperMAC) et le monitor en DiGiCo, qui est maître d'horloge ? Le DN9650 est en ASRC ou en contournement ? | Deux domaines d'horloge reliés par le DN9650. | ASRC actif, chaque côté garde son maître (H11). | |
| Q6 | Bases Spectera : toujours en MADI (une base par port M8), ou aussi en Dante primaire / secondaire ? | Ça change les câbles et les switches à prévoir. | MADI par défaut, comme Star Ac 2027 (E2). | |
| Q7 | Réseau de contrôle HF : un sous-réseau par marque (Shure, Sennheiser) sur le même switch, comme DH 2026, c'est ta règle ? | Pour proposer les adresses IP. | Un switch HF, masque 255.255.0.0, une plage par marque (E4). | |
| Q8 | Tu veux que l'appli calcule les **longueurs de câble** à partir du plan de scène, ou tu les tapes ? | Pour la liste « ce qu'il faut » (M1). | Saisie à la main d'abord, calcul plus tard. | |
| Q9 | MTK952 : entrées audio analogiques seulement, ou aussi AES ? | Fiche Wisycom pas lisible depuis ici. | Analogique, à confirmer. | |
| Q10 | Fréquence par défaut d'un nouveau dossier : 96 kHz en tournée, 48 kHz en événement ? | Pour régler les capacités dès la création. | 48 kHz, réglable (comme aujourd'hui). | |
