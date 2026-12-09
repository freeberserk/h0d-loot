## v0.6.30 — Boutique joueur et livraison canonique directe

- Depuis la carte de stock du marchand, **Ouvrir la boutique** ouvre une fenêtre filtrable (nom et catégorie), avec illustration disponible, conditionnement, prix, stock et aperçu des caractéristiques du Catalogue. Aucun accès aux flags privés du vendeur ; aucun document Item créé à la consultation.
- Achat : Equipment Builder 0.2.8+ crée le véritable Item CSB directement sur le PJ. Nom canonique, clé Catalogue, propriétés et quantité du lot conservés ; aucune mise à jour de prototype du monde. Une nouvelle pile est créée volontairement à chaque achat pour protéger les objets existants, y compris les ressources utilisées en paiement.
- Les références absentes, provisoires, protégées ou dont les propriétés minimales de livraison sont manquantes sont indisponibles ; une charge inconnue n'est pas assimilée à zéro. Certaines offres historiques de Senn exigent donc une validation des charges avant vente. Le stock, les prix et les règles de troc existants ne sont pas modifiés.
- Revalidation par le MJ du prix, du conditionnement, du mode de paiement et de l'aperçu ; compensation des débits sur échec. La boutique réactualise sa carte lorsque le stock est republié. Aucun changement de récupération gratuite des coffres ou de butin de machines.
- **Validation BAC** : mettre d'abord Equipment Builder à jour, puis Loot ; rouvrir le marchand (anciennes cartes à republier), tester les filtres et l'achat d'un lot de 5 flèches renforcées, le bon template des épaulières, les refus sans débit, le paiement mixte, deux clients sur le même vendeur, le remboursement simulé et la préservation des anciens Items. Les tests automatisés ne garantissent pas le rendu et la persistance CSB sur Foundry.

## v0.6.28 — Ouverture de la fenêtre « Associer un marchand » sous Foundry VTT 14
- Correction du message `Error: config.content element must have no attributes` rencontré en MJ à l'ouverture de la seconde fenêtre de liaison Coffre ↔ Marchand.
- Le composant `DialogV2.input` exige un élément `content` sans attribut ; la classe CSS `h0d-merchant-link-dialog` est désormais portée par un élément enfant, conservant la mise en forme et la sélection des champs.
- Test de non-régression reproduisant l'interdiction d'attributs sur l'élément `content` et vérifiant la présence du sélecteur de PNJ marchand actif.
- Aucun changement des stocks, offres, prix, modes de paiement, transactions, permissions ou flags des Actors.
- Vérifier dans BAC-à-SABLES : sélectionner le coffre en MJ, H0D Commerce → Configuration → Configurer la liaison → confirmer le changement, puis choisir le marchand dans la seconde fenêtre.

## v0.6.27 — Lecture directe et fraîche de H0D Catalogue

- Vente : résolution canonique à chaque transaction, prototype actualisé avant remise au PJ, sans recharger le stock de Senn.
- Aucune génération de ressource sans définition Catalogue ; aucune valeur de charge locale appliquée aux nouvelles ressources canoniques.
- Suppression du fallback de l'éditeur marchand sur les listes locales.
- Dépendances Catalogue / Equipment Builder et tests de non-régression.

## v0.6.26 — Liaison optionnelle Coffre ↔ Marchand
- Le coffre H0D peut désormais être lié à un **Actor marchand du monde**, au moyen de son UUID stable. La liaison se configure dans **Stock marchand → Configuration → Marchand associé**. La fiche du marchand est accessible depuis le même panneau.
- Un coffre associé devient un **point d'interaction**, tandis que l'Actor marchand conserve le **stock unique** : tarifs, quantités, mode de paiement, reçus de troc. Les opérations des PJ restent automatiques et sécurisées sur le client MJ.
- Plusieurs coffres peuvent renvoyer vers le même marchand : les achats sont **sérialisés sur l'UUID du marchand** pour empêcher deux retraits simultanés du dernier exemplaire. Les cartes de stock ouvertes sur différents coffres du même marchand sont actualisées après transaction.
- **Compatibilité totale** pour les coffres non associés : leurs stocks et leurs règles actuels restent inchangés. Les anciens stocks locaux des coffres associés sont conservés comme historique inactif, non utilisés pour livrer ou vendre.
- Association cassée, marchand absent/inactif ou référence périmée : échec explicite de l'ouverture ou de la transaction, **sans retour silencieux** au stock local. Les anciennes cartes de troc sont rejetées si la source a changé.
- Option de **transfert volontaire de l'ancien stock** : seulement vers un marchand activé dont le stock et l'historique sont vides ; le transfert copie les offres, paramètres de paiement et reçus, avant l'inscription du lien, avec tentative de restauration si la liaison échoue. Aucune fusion automatique d'offres.
- L'ancien champ `buyerId` (« Fiche acheteur ») reste enregistré pour compatibilité mais n'est jamais utilisé comme identifiant de marchand.
- Tests de régression sur deux coffres, stock unique, liens absents/invalides, permissions MJ, transfert refusé, restauration et non-régression de l'éditeur. Validation BAC-à-SABLES en Foundry VTT 14 encore indispensable.

## v0.6.25 — Refonte visuelle de la fenêtre de gestion du marchand
- L'éditeur MJ **Stock marchand** présente désormais deux onglets : **Stock et marchandises** (par défaut) et **Configuration**.
- Inventaire en cartes compactes avec recherche instantanée, résumé des notes, stock, prix et indication des lots conditionnés ; édition détaillée dépliable.
- Ajout depuis les définitions du Catalogue/Builder ou saisie d'une **clé de référence exacte**, sans création d'articles non livrables ; quantités et prix validés avant ajout.
- Actions par offre : modifier, dupliquer et marquer pour suppression (annulable tant que la fenêtre n'est pas enregistrée). Les indices des offres restent stables même lorsque la liste est filtrée.
- Panneau Configuration : rôle marchand, modes de paiement existants, gestion exceptionnelle de l'import de Senn, et note sur la liaison Coffre ↔ Marchand prévue séparément.
- Bouton Enregistrer du dialogue disponible au pied de fenêtre ; case facultative « Publier aussi la vitrine aux joueurs ». L'import complet du stock de Senn est séparé de la sauvegarde normale et exige toujours confirmation.
- **Compatibilité :** toutes les références, quantités, valeurs, conditionnements, noms et notes sont conservés ; ancien buyerId, historique de troc et paramètres annexes laissés intacts. Une seule écriture du flag marchand à la sauvegarde normale ; aucune écriture tant que l'utilisateur modifie ou annule.
- Protection contre les écrasements de ventes : une sauvegarde est refusée si le stock a changé pendant que la fenêtre était ouverte.
- Aucun changement du flux joueur, du troc, des jetons de reconnaissance ou du Catalogue. Tests automatiques de l'éditeur, de la validation et de la non-régression de commerce ; **essai en Foundry VTT 14** toujours nécessaire.

## v0.6.24 — Correction Foundry v14 de la fenêtre de troc

- Répare l'erreur `config.content element must have no attributes` au clic **Troquer**.
- Transmet à `DialogV2.wait` un `div` racine sans classe/id/style et place `h0d-trade-root` dans un élément enfant.
- Préserve le design, la mise à jour dynamique, l'offre au plus juste, le calcul des surplus et les protections du commerce.
- Tests de régression : racine neutre, classe interne et conservation des interactions.

## v0.6.23 — Charge d'une pièce spéciale selon sa source

- Transmet la charge de la pièce source au transfert rare quand le Catalogue n'a pas encore défini sa charge.
- Empêche de fusionner les piles rares dont la charge unitaire diffère.
- Préserve les charges canoniques, les anciennes piles et les inventaires existants.
- Étend le test de non-régression des transferts rares.

## v0.6.22 — Récupération par composant et charges

- Tirages de pièces rares par clé Catalogue exacte, à chances propres à chaque pièce et persistés à la génération de la carcasse.
- Rendement normal de 1 à 6 ressources par composant ; 0 % rare pour blindages ; demi-rendement et demi-chance rare si endommagé.
- Unicité du résultat : aucun double crédit spécial + matériaux ; pièce détachée à 0 PV sans seconde ressource.
- Conservation des valeurs par défaut du template Ressource, charges validées appliquées et correction MJ ciblée des charges anciennes.
- Pas de modification automatique des inventaires, prix, quantités ou cartes de butin déjà persistées.
- Tests nouveaux et adaptation des tests historiques au refus du double butin.

## v0.6.21 — Paiement marchand : jetons ou ressources
- Deux modes par vendeur ; réglage persistant dans son stock, avec compatibilité des anciennes valeurs `valueBarterEnabled`.
- Débit réel des Jetons de Reconnaissance en premier, complément éventuel en troc ; exclusion stricte des jetons des matières valorisées.
- Vérification du solde, du prix et de la propriété du PJ côté MJ, gestion des surplus, journal marchand et compensation des débits.
- Mode ressources uniquement sans jetons ; conversion de valeurs dépendant de la politique du marchand, aucun taux global.
- Tests ciblés de paiement mixte, anciens commerçants, annulations et remboursements. Pas d'activation automatique des stocks existants.

## v0.6.20 — Interface de troc dynamique et « Offre au plus juste »
- Remplace « Vérifier le troc » par une fenêtre interactive unique présentant le lot, son prix, l'inventaire valorisé, la valeur par unité, les quantités détenues et la valeur cumulée. Chaque changement de quantité actualise instantanément le total, le restant à payer et l'éventuel surplus.
- Bouton **« Offre au plus juste »** : cherche une combinaison **à surplus minimal**, puis **avec le moins d'unités offertes** à égalité, en respectant le stock réel. Algorithme de quantités bornées, sans écriture des Items. Si un inventaire dépasse la capacité de calcul garantie, l'assistance est désactivée plutôt que de proposer un résultat approximatif.
- Confirmation du troc impossible tant que l'offre est insuffisante, que la quantité dépasse l'inventaire ou que le surplus n'est pas expressément accepté. En cas de surplus, l'accord du joueur figure dans la même fenêtre : pas de deuxième dialogue.
- Le client MJ continue de **recalculer** valeur, stock, droits et quantités. Il refuse maintenant aussi la transaction si le prix marchand a changé depuis l'ouverture du dialogue. Pas de validation humaine du MJ.
- Les règles économiques demeurent inchangées : équivalence par valeur optionnelle pour chaque vendeur, pas de rendu de monnaie, aucune valeur inventée pour les Items non cotés et les objets non éligibles.
- Interface CSS responsive et tests automatisés incluant recherche optimale contre oracle exhaustif, interactions de la fenêtre, paiement insuffisant, surplus consenti et quantités invalides. Vérification réelle sous Foundry VTT 14 recommandée sur BAC-à-SABLES.

## v0.6.19 — Autoriser le canal socket entre PJ et MJ (blocage avéré)
- **Cause confirmée** : le manifeste `module.json` ne demandait pas le namespace de socket au serveur. Les clients MJ et PJ étaient bien connectés et les listeners présents, mais les requêtes `module.h0d-loot` n'étaient pas relayées.
- Ajout de `"socket": true` au manifeste Foundry VTT 14. Il autorise les messages sur `module.h0d-loot` utilisés pour consulter carcasses, coffres et vendeurs, prélever des objets et troquer.
- Test de régression en CI : le manifeste doit déclarer ce socket, cohérent avec les émissions et réceptions des scripts.
- Aucun changement du stock, des objets, des conversions de ressources ni des règles commerciales.
- **Important : après mise à jour, quitter le monde puis le relancer** afin que Foundry recharge la déclaration serveur du module. Recharger les navigateurs MJ et joueur et vérifier la réception du message sur le compte MJ.
- La réussite GitHub ne remplace pas un test réel de transmission socket sur Foundry v14.

## v0.6.18 — Recyclage canonique des pièces et diagnostic joueur
- **Conversion fondée sur les fiches machines** : les pièces récupérables utilisent en priorité `H0D_Composant_Loot` (nom exact de ressource présente dans la bibliothèque) ; ne plus décider uniquement d'après « Griffe » ou « Batterie ». Exemples confirmés dans BAC-à-SABLES : Griffe avant droite → Plaques métalliques ; Batterie blanche instable → Cellule d’énergie faible.
- Les anciennes cartes contenant encore `partProps.H0D_Composant_Loot` sont relues avec le même mapping sans modifier automatiquement les stocks existants. Les pièces sans correspondance univoque restent physiques ; les pièces détruites et à zéro PV conservent les règles de butin.
- Si le MJ donne **directement un Item composant machine** à l'inventaire d'un PJ, H0D Loot transforme cet Item en ressource quand le champ Loot correspond exactement à la bibliothèque. Une provenance H0D Loot vérifiable permet aussi de convertir un Objet « PieceMachine ». En cas d'échec de suppression, le module essaie d'annuler le crédit en ressource.
- Nouvelle action MJ `game.h0dLoot.convertExistingPieces()` : sur un token de PJ sélectionné, prévisualise et propose la conversion des anciens objets physiques uniquement si leur pièce d'origine est vérifiable. Aucun balayage automatique des anciennes fiches ni conversion à partir du nom seul.
- Initialisation critique : les écouteurs socket MJ/PJ et coffres sont enregistrés **avant** les chargements facultatifs de ressources, compendiums et RollTables. Les erreurs de cette phase ne rendent plus silencieusement indisponible l'API d'ouverture.
- API alternative indépendante de l'icône Foundry : `game.h0dLoot.open()` et `game.h0dLoot.diagnoseOpen()`; raccourci facultatif configurable dans les commandes clavier (aucune touche imposée).
- Tests ajoutés : valeur canonique explicite, cartes préexistantes, source d'Objet vérifiée, refus d'identité inconnue, conversion directe et ordre d'enregistrement socket.
- **La cause exacte de l'absence de réaction du bouton dans l'instance Foundry n'est pas encore prouvée** : vérification dans BAC-à-SABLES avec les diagnostics locaux indispensable.

## v0.6.17 — Réparer le clic joueur sur machines, coffres et vendeurs
- Le bouton Scene Controls exécute désormais son ouverture via un wrapper capturant aussi les erreurs asynchrones. Toute exception devient une notification visible et une trace console.
- Le client joueur envoie **seulement l'UUID du token ciblé**, sans lire lui-même les flags du coffre ou de l'Actor source. Le client MJ actif décide du type réel (machine, coffre ou vendeur) et publie le butin ou stock approprié.
- Chaque ouverture reçoit un identifiant et un accusé de résultat : un succès n'est affiché qu'après publication effective d'une carte privée ; un échec renvoie le motif. En l'absence de toute réponse du client MJ après 12 secondes, un avertissement diagnostic est montré.
- Un coffre ou vendeur inaccessible ne reste plus silencieux : l'ouverture serveur retourne un état explicite.
- Aucun changement des mécanismes de génération, stock, prélèvement, troc, tarifs, inventaires, permissions et sauvegardes.
- Tests ajoutés : joueur sans permission de lecture Actor, ouverture machine/coffre, réponse MJ, absence de cible, absence de réponse et non-régression des anciennes cartes. **Validation dans Foundry v14 avec comptes MJ et PJ reste requise.**

## v0.6.16 — Publication du correctif ordre des outils

- Version dédiée au correctif des ordres d'affichage distincts et au routage marchand sur client MJ.
- La version 0.6.15 existait déjà avant l'intégration ; la 0.6.16 garantit un nouvel artefact téléchargeable par Foundry.

## v0.6.16 — Ordre stable des outils et routage du marchand

- Remplace les ordres dynamiques calculés depuis la longueur des outils Foundry par six entiers constants distincts.
- Répare la collision d'ordres entre les actions Loot et Commerce et stabilise leur ordre pour les joueurs comme pour les MJ.
- Préserve les droits et données ; corrige le routage vers le marchand côté MJ si le joueur ne peut pas lire les flags de l'Actor, et adapte le test du marchand à la nouvelle constante partagée.

## v0.6.15 — Commerce PJ / vendeur et troc automatique facultatif
- Ouvrir depuis le compte joueur le stock d'un **PNJ vendeur** (Actor Créature/PJ avec rôle Marchand), même sans permission de lecture de ses flags, via le token ciblé (T).
- Séparer butin gratuit et commerce : les anciennes commandes « Prendre » sont refusées côté MJ pour tout marchand, même en cas d'appel forgé.
- Bouton **Troquer** directement sur la carte du vendeur ; choix des ressources et quantités du PJ, puis validation du prix et de l'inventaire au moment de la transaction.
- **Option MJ par vendeur :** utiliser « Valeur / troc » (objets) et « Valeur unitaire » (ressources) comme équivalents numériques des prix en jetons. Ne pas appliquer cette règle sans activation explicite.
- Contrôles MJ automatisés : propriété du PJ, visibilité vendeur, disponibilité, prix exact, référence, valeur, quantités et accord sur éventuel surplus. La transaction ne demande aucune validation du MJ.
- Ressources du PJ décrémentées, article livré, quantité du vendeur décrémentée ; reçu conservé sur l'Actor vendeur. Restauration compensatoire si une écriture échoue. Aucun encaissement par monnaie virtuelle, aucune revente automatique des ressources.
- Tests de non-régression sur règles de valorisation, troc insuffisant, stock, erreurs de livraison, restauration, prix absent, sécurité des anciennes cartes et PNJ vendeurs.
- Validation dans Foundry VTT 14 côté PJ + MJ requise avant usage dans la campagne de production.

## v0.6.14 — Carcasses accessibles au joueur et griffes ordinaires en PM
- Ouverture d'une carcasse depuis un compte joueur : le client transmet la référence du token ciblé, et le client MJ actif lit le stock canonique et publie directement la carte privée au PJ et aux MJ. **Aucune validation humaine** ; aucun besoin d'accès du joueur aux flags protégés du token.
- Retour explicite au joueur si la carcasse est inaccessible ou si le MJ n'a pas encore généré de butin. Aucun tirage automatique sans décision du MJ.
- Les erreurs au clic « Prendre 1 / Prendre tout ce type / Tout récupérer » sont désormais visibles ; la notification de transfert anticipée est retirée. Le résultat réel (succès ou échec) reste transmis par le MJ actif.
- Les **griffes ordinaires** (Griffe, Griffes, Griffe gauche/droite...) de machines se récupèrent sous forme de **Plaques métalliques (PM)** plutôt qu'en Items physiques ; les pièces détruites ne produisent rien.
- Les pièces uniques ou nommées (**Griffe de machine intacte**, Crocs de Sawtooth, modules rares...) conservent leur statut de composant physique. Aucun appariement approximatif n'est appliqué.
- Les anciennes cartes de butin encore en circulation sont interprétées avec cette règle, sans modifier automatiquement les inventaires existants.
- Tests ajoutés : conversion d'une griffe ordinaire, conservation des pièces uniques, ouverture de carte par le client MJ pour un joueur. **Validation réelle Foundry v14 MJ + joueur nécessaire**.

## v0.6.13 — Récupération autonome sans demande d'approbation
- Suppression de la notification trompeuse **« demande de récupération envoyée »** : elle signifiait un message socket technique et non une approbation MJ.
- Suppression du dialogue **« Valider ce retrait avec le MJ »** en mode Stock marchand.
- **Prendre 1 / Prendre tout ce type** exécute directement le circuit de transfert sécurisé. Le joueur ne reçoit une notification de succès qu'après écriture réelle, ou une erreur si le transfert échoue.
- Un client MJ actif effectue toujours silencieusement les modifications protégées par Foundry, **sans aucune intervention ou validation manuelle**.
- Aucun encaissement automatique en mode Marchand ; les prix restent informatifs. Les quantités et les objets déjà possédés ne sont pas modifiés par cette mise à jour seule.
- Tests de non-régression du workflow sans validation ; vérification dans Foundry v14 avec un compte PJ encore nécessaire.

## v0.6.12 — Coffres et stocks accessibles depuis les tokens (sans tuiles)
- Le template `H0D_Actor-template-conteneur v1.0` se consulte directement depuis le token, comme une carcasse : cibler avec T puis utiliser **H0D Loot**. Le MJ peut sélectionner le token et utiliser le même outil.
- La carte de stock du coffre affiche les marchandises et leurs quantités ; les PJ peuvent **Prendre 1** ou **Prendre tout ce type**. **Tout récupérer** n'est proposé que hors mode Marchand.
- Transfert automatisé vers le PJ possédé/contrôlé via le MJ actif, avec contrôle des droits, stock réel relu sur l'Actor, sérialisation des retraits concurrents et mise à jour des cartes.
- Pour le mode **Stock marchand**, le prélèvement **ne débite pas la monnaie** : confirmation informative côté joueur et paiement à régler avec le MJ. Ce n'est pas encore un système d'achat sécurisé.
- Les offres sans quantité (null, valeur absente ou champ vide) sont affichées avec une **quantité par défaut de 1**. Les valeurs déjà renseignées, notamment 0, sont conservées. La valeur 1 devient persistante à la sauvegarde ou au premier prélèvement.
- Conserve également la **quantité par achat** du stock canonique : chez Senn, **1 offre de Flèches renforcées ×5 = 5 flèches** dans l’inventaire, et non 1 ou 10. Compatible avec les stocks historiques portant leur clé de catalogue.
- Les nouvelles importations du stock Senn appliquent également cette règle ; aucune migration globale ni modification des inventaires existants à l'activation.
- Les objets transférés proviennent d'une **référence exacte** H0D Equipment Builder / Catalogue. Les références non générables sont refusées sans diminution du stock ; aucune substitution approximative.
- L'accès public par **tuiles** est désactivé. Les anciens flags de tuiles restent inchangés pour permettre un retour arrière.
- Tests automatisés ajoutés. **Validation en situation sur Foundry VTT v14 encore nécessaire**.

## v0.6.11 — H0D Catalogue source de référence pour les marchands et les nouvelles ressources
- Liste des offres éligibles provenant du Catalogue plutôt que des seules définitions Equipment Builder.
- Résolution contrôlée des ressources ; propriétés canoniques sur nouvelles prises uniquement, inventaires antérieurs inchangés.
- Stock Senn, pénuries inconnues et RollTables conservés.
- API d'audit des ressources historiques sans fusion automatique.

## v0.6.10 — Prélèvement autonome des carcasses (sans validation du MJ)

- Après clic sur « Prendre 1 », « Prendre tout ce type » ou « Tout récupérer », le **joueur transfère directement vers son PJ possédé / contrôlé**. Aucune fenêtre d'approbation du MJ n'est affichée.
- Les cartes privées ouvertes par les joueurs sont désormais adressées aussi aux MJ : le client MJ principal reçoit automatiquement la demande de transfert. Cela répare une situation où la carte privée était introuvable côté MJ.
- Les anciennes cartes privées de carcasses peuvent être traitées depuis le butin canonique enregistré sur le Token, même si la carte n'apparaît pas dans les messages du MJ.
- Les prélèvements simultanés d'une même carcasse sont sérialisés afin d'éviter qu'un même composant soit prélevé plusieurs fois.
- Les contrôles d'appartenance du PJ, de quantité restante, d'identité de la carcasse et la mise à jour des cartes sont conservés.
- **Un client MJ actif reste nécessaire techniquement** pour appliquer les modifications protégées par Foundry, mais **n'a aucune action de validation à effectuer**. Les transactions hors connexion MJ ne sont pas couvertes.
- Validation en serveur Foundry v14 requise : tests automatisés de présence des garde-fous réussis.

## v0.6.9 — Consultation des étals sans sélection de tuile (joueurs)

Foundry v14 ne permet pas aux joueurs de sélectionner les tuiles comme le MJ. H0D Loot propose désormais un accès supplémentaire indépendant de cette sélection.

- Dans les **contrôles des Tokens**, nouveau bouton **« H0D Commerce — consulter les marchands de la scène »**, accessible aux MJ et aux joueurs.
- Une seule vitrine accessible : elle s'ouvre directement. Plusieurs vitrines : fenêtre de choix des marchands.
- Seules les **tuiles visibles et liées à un marchand actif sur la scène actuelle** sont proposées ; aucune permission sur l'Actor marchand ou sur le calque Tuiles n'est requise.
- Le **double-clic sur la tuile** reste disponible en complément (à confirmer sur chaque configuration Foundry).
- Aucun changement des stocks, liens de tuiles ou droits de PJ ; aucun achat automatique.
- Un test automatise l'ouverture de la vitrine depuis la barre d'outils avec un compte joueur sans accès aux Actors.

**Test** : charger la scène avec le compte joueur, sélectionner les **contrôles des Tokens** à gauche, puis cliquer sur l'icône boutique « consulter les marchands ». La fenêtre doit afficher les offres de Raska. Ne pas chercher à sélectionner sa tuile avec le joueur : cette opération est réservée au MJ dans Foundry.

## v0.6.8 — Correctif : marchands sur tokens non liés

- Le sélecteur de la tuile recherche désormais les marchands du répertoire **et** les Actors synthétiques des tokens présents sur les scènes. Un marchand configuré directement sur un token non lié n'est plus ignoré.
- Les options distinguent « (répertoire) » et « (token — Nom de la scène) » pour éviter les confusions si plusieurs exemplaires d'un PNJ existent.
- Chaque vitrine mémorise la source exacte de son stock ; les mises à jour d'un token ne remplacent pas celles de l'Actor du répertoire (ou d'un autre token).
- Les anciennes tuiles liées à des Actors du répertoire restent compatibles. Aucun stock n'est réinitialisé, aucune donnée d'inventaire personnel n'est modifiée.
- Test automatisé du cas token non lié ajouté, en plus des contrôles structurels existants. Validation de l'interface en jeu encore nécessaire.

**Test** : mettre à jour H0D Loot, vérifier sur le token PNJ que « Rôle Marchand » est activé, sélectionner la tuile et rouvrir « Associer la tuile ». L'entrée du marchand doit apparaître avec son origine.

## v0.6.7 — Vitrine marchande liée à une tuile Foundry v14

Cette version utilise **une tuile déjà placée sur la scène** : aucun JSON de tuile à exporter, importer ou recréer. Le stock du marchand reste sur l'Actor, **hors encombrement**.

**Configurer la tuile (MJ)** :
1. Vérifier que H0D Loot v0.6.7 est actif et que le PNJ possède le rôle Marchand activé.
2. Sur la scène, passer aux **contrôles des tuiles**, sélectionner **une seule tuile** (par exemple « Stock Marchand »).
3. Cliquer sur l'outil **boutique — lier la tuile sélectionnée à un marchand** dans les contrôles des tuiles.
4. Choisir le PNJ Marchand, puis valider. L'association est sauvegardée sur la tuile.
5. Pour retirer la liaison : sélectionner la même tuile et choisir « Aucun (détacher la vitrine) ».

**Consultation (joueurs)** : sur la scène, **double-cliquer sur l'image de la tuile**, sans passer par l'outil Tuiles (réservé au MJ). Une fenêtre affiche les offres par catégorie avec quantités et prix, sans accès à la fiche du marchand. Le MJ peut aussi tester depuis un autre outil que celui d'édition des tuiles.

**Fonctionnement** :
- `flags.h0d-loot.merchant` sur l'Actor reste la **source du stock**. La tuile conserve uniquement un **instantané public filtré** (`flags.h0d-loot.merchantTile`) : nom du marchand, nom/catégorie des articles, quantité, prix et monnaie. **Aucune note privée, fiche d'Actor, droit de propriété ou inventaire personnel** n'est transmis aux joueurs.
- Les changements du stock et du rôle Marchand mettent à jour les tuiles associées via le client MJ connecté. Si le MJ est hors ligne pendant une modification effectuée par une autre voie, la tuile peut montrer la dernière version publiée ; le MJ peut resynchroniser ensuite.
- Une tuile masquée n'est pas interactive pour les joueurs. La désactivation du rôle Marchand suspend la vitrine sans effacer la liaison.
- Les tuiles et le stock existants sont conservés. La publication en chat de v0.6.6 reste disponible.
- Aucun transfert d'objet ni paiement automatique dans cette version.

**API MJ de secours**, si le bouton des contrôles des tuiles n'est pas affiché dans une configuration Foundry :
`game.h0dMerchant.linkSelectedMerchantTile()` ouvre le même sélecteur sur la tuile actuellement sélectionnée.
`game.h0dMerchant.syncMerchantTiles(actor)` republie son stock sur toutes les tuiles liées.

**Validation** : tests de structure/syntaxe automatisés réussis en CI ; le déclenchement du double-clic et l'affichage côté joueur nécessitent encore un test réel sous Foundry v14.

## v0.6.6 — Vitrine publique et catalogue uniquement
- Suppression du formulaire « Ajouter une marchandise libre » ; ajouts via H0D Equipment Builder uniquement.
- Nouvelle action « Enregistrer et publier la vitrine aux joueurs » : crée une carte de chat publique avec les offres, quantités et prix, sans accès à la fiche PNJ.
- La publication est un instantané : les changements suivants nécessitent une nouvelle publication. Aucun achat ni paiement automatique.
- Les stocks existants et les références libres historiques sont conservés et restent modifiables/supprimables.

## v0.6.5 — Catégories du stock marchand
- Le sélecteur Equipment Builder regroupe désormais les références par type (armes, armures, munitions, objets, ressources, autres types présents), avec ordre alphabétique dans chaque groupe.
- Les données et les transactions ne changent pas. Aucun template CSB modifié.

## v0.6.4 — Sélection depuis H0D Equipment Builder

- L'éditeur du stock marchand propose les références de `game.h0dEquipmentBuilder.getReferenceCatalog()` lorsque le Builder est actif.
- L'ajout conserve la clé et le nom canoniques, avec quantité, prix et monnaie définis par le MJ.
- Les stocks précédents et les articles libres sont conservés. Aucun transfert ni paiement automatique.
- Aucune modification requise des templates Actor ni du Builder ; validation en jeu encore nécessaire.

## 0.6.3 — Édition des stocks marchands
- Accès depuis l'en-tête Actor, modification des offres, ajout/suppression ; aucune transaction automatique.

## 0.6.2 — Marchands optionnels
- Stock marchand hors encombrement via flags Actor, interface MJ, sélection d'un acheteur et import du stock de Senn depuis Catalogue.
- Aucun transfert ni paiement automatique.

## 0.6.1
- Récolte dirigée activée automatiquement à l'ouverture de l'outil MJ ; suppression du choix libre/dirigé dans cette fenêtre. Le bouton classique reste aléatoire.

## 0.6.0 — Récolte dirigée par le MJ après scan
- Nouvel outil MJ pour définir, sur une ou plusieurs carcasses de faune, les familles de ressources autorisées et une ressource garantie.
- Respect des tables et de leurs poids : viande, os, peau, trophée, autres résultats ; aucun barème ni objet inventé.
- Cas concret chiens sauvages : désactiver la viande et garantir une peau.
- Réconciliation des butins existants **sans reroll ni annulation des prélèvements** ; synchronisation des cartes et flags.
- Note de scan visible dans la carte ; réglages persistants sur le token, conservés lors d'une régénération.
- Machines et humanoïdes exclus de cette règle.

## 0.5.1 — Génération en série sans fermeture de fenêtre

- La fenêtre reste ouverte après une génération ; conserve le profil, le mode et les champs saisis pour une nouvelle opération.
- Bouton **Exécuter** dans le formulaire et bouton **Fermer** explicite ; protection contre les doubles clics et l'exécution simultanée.
- Affichage du résultat/erreur dans la fenêtre sans la fermer.
- Concerne uniquement le dialogue MJ de **génération manuelle de butin** ; les fenêtres de récupération des joueurs restent inchangées.
- Données et règles de génération inchangées. La fermeture du dialogue n'annule pas un document déjà créé.

## 0.5.0 — Rapport MJ des composants détruits
- Les pièces détachables dont l'état final est **Détruite** restent totalement exclues du butin : aucun composant et aucune récupération secondaire.
- Lors de la génération d'un butin Machine, H0D Loot crée désormais un **message privé aux MJ** listant uniquement ces pièces détruites.
- Le rapport affiche le nom de la pièce, ses PV finaux et la mention **aucun rendement**.
- Ce rapport ne contient aucun bouton de récupération et n'est jamais visible par les joueurs.
- Le message privé est rattaché au cycle de butin de la carcasse : une régénération avec suppression des cartes nettoie aussi l'ancien rapport.
- Les cartes de butin joueurs restent inchangées et ne montrent pas les pièces détruites.

## 0.4.0 — Récupération autonome & composants détériorés
- Les joueurs peuvent récupérer eux-mêmes le butin vers leur PJ contrôlé, sans assignement manuel du MJ.
- Fallbacks destinataire : personnage assigné, unique PJ possédé sur la scène, unique PJ possédé dans le monde, puis choix joueur.
- Le MJ actif reste l'autorité technique du transfert en arrière-plan.
- Pièce détachée avec PV > 0 : elle reste un composant exploitable pour le craft ; son état reflète ses PV restants.
- Pièce détachée à 0 PV : elle devient un **composant détérioré** transférable (Objet / Pièce de machine, état Cassé).
- Un composant détérioré fournit en plus **1 ressource secondaire** selon sa famille :
  - réservoir / bonbonne / sac de fluide → fluide élémentaire correspondant ;
  - batterie / réacteur / générateur → cellule d’énergie faible ;
  - optique / radar / capteur → lentilles optiques ;
  - électronique / module / relais → circuit ancien abîmé ;
  - structure / griffe / plaque / membre rigide → plaques métalliques ;
  - stabilisateur / câblage / élément souple → fibres synthétiques ;
  - cœur / noyau → noyau de machine adapté à la catégorie Petite / Moyenne / Lourde.
- Si l’élément d’un réservoir est impossible à déterminer, le rendement reste volontairement « À arbitrer par le MJ ».
- Une pièce détruite reste exclue de cette règle de récupération.
- Aucune modification des templates n’est requise pour cette version.

## 0.3.0 — Pièces de machine récupérables
- Lecture des composants physiques embarqués, sans convertir les attaques abstraites en butin.
- Seules les pièces détachables et récupérables sont éligibles ; châssis toujours exclus.
- Pièces intactes : objets H0D de type PieceMachine dans l'inventaire du PJ.
- Pièces endommagées : 1 ressource générique H0D par composant, selon son type (barème provisoire à régler).
- Pièces à 0 PV et non détruites : entrée informative non transférable, dans l'attente du rendement MJ.
- Répartition PNJ/faune et carcasses persistantes inchangée.

# Changelog

## 0.2.0
- Butin persistant sur les tokens/carcasses.
- Ouverture du butin par les joueurs via ciblage T + bouton H0D Loot.
- Possessions réelles des PNJ et membres de faction.
- Régénération explicite via bouton dédié, sans Maj+clic.
- Migration à la volée des carcasses v0.1.1.
- Cartes regroupées par catégories : armes, armures, munitions, objets, ressources.
