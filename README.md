## v0.6.30 — Boutique joueur et livraison canonique directe

- Depuis la carte de stock du marchand, **Ouvrir la boutique** ouvre une fenêtre filtrable (nom et catégorie), avec illustration disponible, conditionnement, prix, stock et aperçu des caractéristiques du Catalogue. Aucun accès aux flags privés du vendeur ; aucun document Item créé à la consultation.
- Achat : Equipment Builder 0.2.8+ crée le véritable Item CSB directement sur le PJ. Nom canonique, clé Catalogue, propriétés et quantité du lot conservés ; aucune mise à jour de prototype du monde. Une nouvelle pile est créée volontairement à chaque achat pour protéger les objets existants, y compris les ressources utilisées en paiement.
- Les références absentes, provisoires, protégées ou dont les propriétés minimales de livraison sont manquantes sont indisponibles ; une charge inconnue n'est pas assimilée à zéro. Certaines offres historiques de Senn exigent donc une validation des charges avant vente. Le stock, les prix et les règles de troc existants ne sont pas modifiés.
- Revalidation par le MJ du prix, du conditionnement, du mode de paiement et de l'aperçu ; compensation des débits sur échec. La boutique réactualise sa carte lorsque le stock est republié. Aucun changement de récupération gratuite des coffres ou de butin de machines.
- **Validation BAC** : mettre d'abord Equipment Builder à jour, puis Loot ; rouvrir le marchand (anciennes cartes à republier), tester les filtres et l'achat d'un lot de 5 flèches renforcées, le bon template des épaulières, les refus sans débit, le paiement mixte, deux clients sur le même vendeur, le remboursement simulé et la préservation des anciens Items. Les tests automatisés ne garantissent pas le rendu et la persistance CSB sur Foundry.

## v0.6.29 — Sécurisation de « Tout récupérer » (préparation)

- Refus du lot **avant tout transfert** lorsqu'une ressource ou pièce rare n'est pas résolue par H0D Catalogue, ou lorsque la source d'un équipement est introuvable.
- Enregistrement des prises ligne par ligne : une interruption ultérieure ne remet pas les lignes précédentes à disposition. Les erreurs de persistance pendant une ligne restent signalées et nécessitent une vérification du PJ.
- Aucune modification automatique des inventaires ou des stocks de marchands ; validation sur BAC-à-SABLES nécessaire.
- La branche de correctif du Catalogue 0.1.16 doit être installée et testée avant d'exercer les 45 ressources historiques.

## v0.6.28 — Fenêtre d'association Coffre ↔ Marchand

Correction de la fenêtre « Associer un marchand » sous Foundry VTT 14. Dans v0.6.27, le clic « Configurer la liaison » affichait la première confirmation puis échouait sur `Error: config.content element must have no attributes`. Le dialogue d'association est maintenant construit avec un conteneur de contenu sans attribut et un panneau interne pour les styles.

Pour associer le coffre au marchand : en MJ, activer d'abord le rôle Marchand du PNJ et enregistrer. Ensuite sélectionner le **coffre**, ouvrir H0D Commerce → Configuration → Configurer la liaison, confirmer la fermeture de l'éditeur, puis choisir le PNJ dans la seconde fenêtre. Ne cocher le transfert du stock historique du coffre que lorsque le PNJ cible ne possède aucune offre ni aucun historique de troc et que le transfert est souhaité.

La correction ne modifie aucun stock ni lien automatiquement. Tester la liaison et le troc réel dans BAC-à-SABLES avant toute utilisation en production.

---

## v0.6.27 — Livraison depuis H0D Catalogue uniquement

- Le marchand consulte **directement** H0D Catalogue pour les catégories et les références d'Items. Aucune liste de secours depuis Equipment Builder si le Catalogue est indisponible.
- À chaque achat, H0D Loot demande à Equipment Builder d'**actualiser le prototype généré** depuis le Catalogue avant de le transférer (`mode:"update"` au lieu de `skip`).
- Pour les nouvelles ressources de butin, absence de correspondance canonique = refus explicite, sans version de secours. Le compendium sert au support CSB / à l'illustration ; les caractéristiques et charges validées du Catalogue priment. Pas de recalcul de charge local sur ces nouveaux transferts.
- Ni la liste des offres, ni leurs prix, quantités, conditionnements ou stocks déjà vendus ne sont réimportés ni réinitialisés. Les Items déjà dans les inventaires PJ restent inchangés.
- Exige H0D Catalogue et H0D Equipment Builder ; mettre à jour ces deux modules avant H0D Loot.

## v0.6.26 — Associer un coffre à un marchand sans casser le troc existant

Le coffre H0D peut agir comme **point physique d'interaction**, avec le stock unique et les prix sur un **Actor marchand** distinct.

### Configuration MJ
1. Sélectionner l'Actor du PNJ vendeur, puis ouvrir **H0D Commerce** et activer son **rôle Marchand**.
2. Sélectionner le coffre déjà fonctionnel, ouvrir **H0D Commerce → Stock marchand → Configuration → Configurer la liaison**.
3. Choisir le marchand actif dans la liste. Si l'Actor marchand n'a aucune offre ni aucun historique, il est possible de cocher **Transférer le stock actuel du coffre** ; sinon le nouveau lien utilisera simplement le stock existant du marchand sans copier les offres locales.
4. Confirmer. Rouvrir le coffre : son écran de stock affiche le stock du marchand associé. Les PJ continuent de cibler le coffre avec **T** et d'utiliser H0D Loot / Troquer, sans interaction MJ supplémentaire.

Le lien est enregistré sous `flags.h0d-loot.linkedMerchantUuid` sur le coffre et référence l'UUID de l'Actor marchand (pas celui d'un token). Plusieurs coffres peuvent pointer vers le même marchand : ils partagent les quantités, les prix, le mode de paiement et les reçus. Le système sérialise les transactions par marchand.

**Aucun transfert implicite :** un coffre déjà configuré fonctionne exactement comme avant tant que sa liaison est vide. Si un lien est activé, son ancien stock local reste en sauvegarde inactive ; le joueur ne peut plus y accéder ni y prélever gratuitement. En cas de lien invalide ou de marchand désactivé, l'action est refusée avec une erreur explicite. La désassociation réactive volontairement le stock local historique.

**Important :** le transfert depuis un coffre est proposé uniquement si l'Actor marchand cible n'a ni offres ni reçus de troc. S'il possède déjà un stock, aucune offre n'est remplacée ; conserve son stock ou commence par préparer un Actor marchand vide. Si une transaction arrive pendant que l'éditeur est ouvert, la sauvegarde refuse d'écraser le stock réellement modifié.

La liaison Coffre ↔ Marchand est indépendante de l'ancien champ « Fiche acheteur » (`buyerId`), conservé en mémoire uniquement. Aucun changement des règles de jetons, de troc, de récupération de machines ou de permissions PJ.

**Validation BAC-à-SABLES :** lier le coffre de test au PNJ, essayer un échange à 1 jeton depuis le compte joueur, vérifier la diminution sur la **fiche du marchand**, rouvrir le coffre, puis vérifier un deuxième coffre associé au même PNJ. Tester également la désassociation et l'absence d'accès au vieux stock en cas de lien volontairement invalide.

---

## v0.6.25 — Gestion des marchands plus rapide

Ouvre **Stock marchand** depuis l'Actor ou le coffre concerné. La nouvelle fenêtre (largeur initiale 925 px, redimensionnable) est divisée en **Stock et marchandises** et **Configuration**.

Dans **Stock**, une recherche filtre les offres sans en supprimer aucune. Chaque carte affiche le nom, la note, le stock, le prix et, si nécessaire, le conditionnement du lot (par exemple flèches ×5). Le crayon ouvre les champs pour modifier quantité, prix, devise, nom et note ; les icônes permettent de dupliquer ou de marquer une offre pour suppression, avec annulation immédiate. **Ajouter un article** donne accès aux références visibles de H0D Catalogue ou à la saisie d'une clé exacte déjà définie ; une clé libre inconnue ne peut pas être enregistrée car Equipment Builder ne pourrait pas générer le gain du PJ.

Dans **Configuration**, tu retrouves le rôle marchand et les deux modes de paiement actuels. L'ancienne association **Fiche acheteur** n'est plus exposée dans l'interface, mais sa valeur est conservée dans les flags de l'Actor en attendant une future association Coffre ↔ Marchand (chantier distinct). Le remplacement du stock entier par celui de **Senn** est isolé et demande une confirmation explicite ; l'import reste une action spéciale immédiatement enregistrée.

Le bouton **Enregistrer** valide les champs puis écrit l'état marchand en une seule opération. La case **Publier aussi la vitrine aux joueurs** est indépendante. **Annuler** n'applique aucune modification d'édition. Si un PJ a acheté pendant que tu éditais le stock, la fenêtre refusera l'enregistrement afin de ne pas restaurer par erreur des quantités déjà vendues. Le commerce des joueurs, les jetons et les règles de troc ne sont pas modifiés par cette version.

**Vérification conseillée dans BAC-à-SABLES :** ouvrir une liste longue, filtrer et modifier une offre, déplier et dupliquer une ligne, tester une suppression annulée, enregistrer puis rouvrir, vérifier le conditionnement d'un lot, tester Annuler et le remplacement Senn uniquement sur une copie. La validation GitHub ne prouve pas le rendu et les interactions réels sous Foundry VTT 14.

---

## v0.6.24 — Correctif du dialogue de troc sous Foundry v14

Le clic **Troquer** sur une offre de marchand ouvrait une erreur `config.content element must have no attributes`. La cause était la classe CSS `h0d-trade-root` directement appliquée au `<div>` HTMLElement remis à `DialogV2.wait`. Foundry v14 exige un élément racine **sans aucun attribut**.

Le `<div>` racine transmis au dialogue est désormais neutre. La classe et le contenu interactif ont été déplacés dans un `<div class="h0d-trade-root">` imbriqué ; les gestionnaires d'événements ciblent ce même élément interne.

- Correction de l'ouverture du dialogue sans changer les prix, les modes de paiement, le stock ou les permissions MJ/joueurs.
- Tous les tests de calcul d'offre, de quantités et de validation du surplus restent actifs. Ajout de tests empêchant le retour d'attributs sur la racine du dialogue.
- Aucun traitement automatique des inventaires ou des transactions passées. Le transfert reste vérifié côté MJ à la confirmation.

## v0.6.23 — Charge des pièces rares issues des machines

Amélioration du transfert des composants rares : lorsque le Catalogue ne possède pas encore une charge propre, le nouveau butin peut utiliser la **charge de la pièce entière** fournie par Machine Builder (champ `H0D_Composant_Charge_Entiere`). La provenance est conservée dans le flag `chargeFromSourceComponent`.

Une charge canonique explicite du Catalogue reste prioritaire. Si deux rares de même nom possèdent des charges différentes, elles ne sont pas fusionnées dans la même pile. Aucun inventaire existant n'est réécrit automatiquement. Sans charge de Catalogue ou de composant, le zéro reste un substitut technique annoté, et non un choix de règle validé.

## v0.6.22 — Récupération : rendements, rareté et charges

**Machine Builder v0.12.0** transmet le rendement, la charge de la pièce entière, une probabilité rare par composant et une clé de Catalogue exacte. Lorsqu'une carcasse est générée, chaque composant donne **soit une pièce rare cataloguée, soit les ressources normales**. Le tirage est mémorisé dans le flag de carcasse, sans relance à chaque consultation.

- Griffes/cornes et capteurs : 10 % si une pièce rare correspondante existe ; modules électroniques : 5 % si une référence rare correspondante existe. Aucun substitut inventé.
- Plaques de blindage : jamais rares par ce système, mais fournissent plusieurs **PM** (2 / 4 / 6 selon gabarit, ou valeur explicitement déclarée).
- Endommagé : rendement /2 (arrondi à l'inférieur, minimum 1 si récupérable), chance rare /2. Détruit ou 0 PV : aucune ressource ni rareté ; les anciennes pièces détachées à 0 PV restent visibles sans seconde récompense.
- Les noyaux, trophées et modules spéciaux existants sont conservés. La table de butin de châssis continue à fournir ses ressources indépendantes sans compter deux fois le même composant.
- Le transfert d'une rare utilise exclusivement `catalogueKey` validée dans **H0D Catalogue**. Les pièces rares sans charge unitaire chiffrée reçoivent un zéro technique annoté **charge spéciale à valider**, jamais une valeur de troc inventée.
- Les charges communes suivent le barème validé : PM 1, fibres/circuits/lentilles 0,25, fluides/cellules faibles 0,5, cellules stables 1, noyaux 2/4/8. Les munitions restent à charge 0.
- Les nouveaux transferts conservent les propriétés du template CSB avant d'appliquer celles du Catalogue, ce qui corrige le risque d'affichage `ERROR` lié aux charges absentes.

**Aucune migration automatique des inventaires, des carcasses déjà générées ou des acteurs machines.** Un MJ peut corriger les seules charges manquantes du personnage sélectionné, à son initiative, dans la console Foundry : `await game.h0dLoot.syncResourceCharges()`. Les charges déjà non nulles restent intactes.

## v0.6.21 — Deux modes de paiement marchand

La fiche **H0D — Stock marchand** propose deux choix : **Jetons prioritaires + ressources complémentaires**, ou **Ressources uniquement**.

- En mode jetons prioritaires, le PJ utilise d'abord les vrais Items « Jeton de Reconnaissance » de son inventaire, puis paie le solde via la valeur des ressources ou objets proposés. Pas de conversion automatique de ressources en jetons.
- Le mode ressources uniquement conserve le troc par valeur : aucun Jeton de Reconnaissance n'y est utilisé, même si sa valeur a été renseignée par erreur.
- Le prix et le solde sont revérifiés côté MJ avant tout débit. Le paiement mixte et la livraison sont compensés en cas d'échec. Un changement de quantité de jetons pendant la fenêtre demande de rouvrir le stock.
- Les anciens marchands qui avaient activé le troc restent **ressources uniquement**. Ceux qui l'avaient désactivé ne sont pas activés silencieusement. Importer volontairement le stock de Senn configure les jetons prioritaires.
- Les anciennes offres chiffrées en jetons sont conservées ; le mode ressources uniquement accepte aussi des prix explicitement libellés en `ressources`.
- Requiert H0D Catalogue 0.1.11 et le template Ressource v2.6 pour générer et identifier les nouveaux jetons. Aucun stock ni inventaire de campagne n'est réécrit à l'installation.
- Les tests de logique ne remplacent pas une validation MJ + joueur dans Foundry v14 BAC-à-SABLES : tester la présentation des dialogues, l'achat mixte, le paiement complet, l'échec de livraison et le stock existant de Senn.

## v0.6.20 — Troc interactif en temps réel

Dans le stock d'un **vendeur dont le troc automatique par valeur est activé**, le PJ clique sur **Troquer** pour ouvrir une fenêtre indiquant clairement le **prix de l'article**, la **quantité de chaque ressource possédée**, sa **valeur unitaire en jetons** et le **sous-total offert**. Le total, la progression, le montant restant et le surplus se recalculent à chaque clic sur **+ / −** ou saisie numérique.

Le bouton **Offre au plus juste** choisit une composition de ressources qui couvre le prix avec le plus petit surplus possible, puis minimise le nombre d'unités cédées à surplus égal. Les champs restent modifiables : le joueur peut rééquilibrer son offre librement. Pour les inventaires dont les montants dépassent la limite de calcul exacte, le bouton sera indisponible et la sélection manuelle restera possible ; aucune offre approximative ne sera présentée comme optimale.

Le bouton **Troquer — confirmer** ne devient actif que lorsque le prix est couvert et que les quantités sont valides. Si le joueur propose davantage que le prix, l'interface affiche la différence **non rendue** et exige une case de consentement au surplus, dans la **même fenêtre**. Modifier l'offre réinitialise cet accord.

Une fois le troc confirmé, **le client MJ connecté revérifie l'inventaire réel, le stock, le prix et les droits** avant de livrer l'article et de retirer les ressources. L'interface ne change pas la règle de troc : seul un vendeur explicitement configuré pour cette équivalence l'accepte, et les ressources non cotées n'ont toujours aucune valeur créée artificiellement.

**Essai BAC-à-SABLES :** faire un troc à valeur exacte avec des Plaques métalliques, puis un troc avec surplus ; vérifier que la case est obligatoire, que les ressources sont correctement débitées et que le vendeur perd exactement un lot. Les tests CI sont distincts de la validation réelle Foundry 14.

---

## v0.6.19 — Correction indispensable pour les actions côté joueur

Le manifeste inclut maintenant `"socket": true`. Ce champ est **obligatoire** pour que Foundry VTT relaie les événements `module.h0d-loot` entre les navigateurs MJ et joueur. Sans lui, la détection du MJ et l'enregistrement local des écouteurs peuvent être positifs, mais les messages ne parviennent pas au MJ.

**Installation :** mettre H0D Loot à jour, **quitter le monde et le relancer**, puis recharger les deux navigateurs. Un simple rafraîchissement de la page peut ne pas suffire, car le serveur doit enregistrer la déclaration de socket du package au chargement.

**Vérification dans BAC-à-SABLES :** sur deux clients connectés, cibler une machine dont le butin a été généré, cliquer H0D Loot côté joueur et vérifier une carte privée. Tester ensuite le coffre et le vendeur. Le prélèvement et le troc restent soumis à leurs contrôles habituels.

Aucun changement de règles de récolte ou des inventaires n'est effectué par cette version.

---

## v0.6.18 — Diagnostic direct et correspondances de ressources

Le module lit **`H0D_Composant_Loot` sur chaque pièce machine**. Si ce champ correspond exactement à une ressource H0D, la récupération remet cette ressource (par exemple une *Griffe avant droite* donne une *Plaque métallique*, une *Batterie blanche instable* donne une *Cellule d'énergie faible*). Le module conserve les composants non résolus comme pièces physiques au lieu d'inventer des équivalences.

**Accès de secours au butin côté joueur** : cibler le token avec **T**, puis exécuter depuis une macro script personnelle :
```js
await game.h0dLoot.open();
```
Ce chemin est indépendant du bouton Scene Controls, mais utilise le même canal MJ pour accéder au token et publier sa carte. L'API doit être disponible dès que le monde est prêt. Pour obtenir un diagnostic dans la console Foundry (F12) : `game.h0dLoot.diagnoseOpen()`. Retour : version réellement chargée, écouteurs disponibles, cible, MJ actif et disponibilité des ressources. Un raccourci « H0D Loot — ouvrir le butin ciblé » peut également être configuré depuis les contrôles de clavier Foundry.

**Correction des pièces déjà reçues** : le MJ sélectionne **un seul token PJ** puis lance `await game.h0dLoot.convertExistingPieces();` depuis la console ou une macro script MJ. Une fenêtre présente la liste exacte avant toute modification ; les objets sans source claire restent intacts. Cela ne réécrit pas les inventaires à l'installation.

Les tests GitHub ne prouvent pas le bon fonctionnement sur ton navigateur : après installation, comparer la macro et le bouton dans BAC-à-SABLES et communiquer le résultat de `diagnoseOpen()` si le problème persiste. Ne pas utiliser la fonctionnalité sur la campagne de production sans validation MJ + PJ.

---

## v0.6.17 — Ouverture joueur du butin et des vendeurs

Sur un compte joueur, **cibler un token machine, coffre ou PNJ vendeur avec T**, puis utiliser l'outil H0D Loot dans les contrôles Tokens. Le module n'exige plus de lire les flags de l'Actor sur le client joueur : il transmet l'identifiant du token au MJ connecté, qui publie la carte privée et confirme l'ouverture. **Aucun clic ni autorisation humaine du MJ** n'est demandé. Les commandes de prélèvement et de troc conservent leurs règles et contrôles existants.

Si l'ouverture échoue, le joueur voit une raison précise. Si le client MJ ne répond pas dans les 12 secondes, le joueur reçoit un avertissement invitant à vérifier que H0D Loot est actif et rechargé sur les deux sessions. La console peut aussi montrer l'exception de bouton. Les stocks, objets possédés et configurations de commerçants ne sont pas modifiés par cette version.

**À vérifier en BAC-à-SABLES** : (1) machine dont le butin est déjà généré, (2) coffre Conteneur, (3) PNJ vendeur, (4) absence de cible T, (5) MJ non connecté. Une publication GitHub et des tests automatisés réussis ne constituent pas une validation sur le serveur.

---

## v0.6.16 — Mise à jour réellement publiée

Les modifications d'ordre stable des outils et du routage marchand sont publiées sous 0.6.16. Le tag 0.6.15 était déjà utilisé par une version antérieure et ne pouvait pas servir à distribuer ces changements via le pipeline existant.

## v0.6.16 — Ordre stable des outils Foundry

Les six commandes H0D des barres de scène ont désormais des **ordres numériques fixes et distincts** (200–250), définis dans `scripts/h0d-tool-order.js`. La création d'un outil ne dépend plus de `Object.keys(tools).length`, qui faisait dépendre le classement de l'ordre d'enregistrement des hooks et produisait des collisions (notamment entre Loot et Commerce).

- Tokens : butin (200), prélèvement MJ (210), régénération MJ (220), gestion marchand MJ (230), consulter les marchands (240).
- Tuiles : lier un marchand MJ (250).
- Les droits des joueurs / MJ, comportements, actions et données de butin restent inchangés.
- Test dédié : unicité et câblage des ordres. Aucune migration des Actors, Tokens ou stocks.

## v0.6.15 — Commerce et troc par les PJ depuis le token d'un vendeur

Les PNJ utilisant un template Créature ou PJ peuvent également être **vendeurs H0D** : sélectionne le token en MJ, ouvre l'outil **H0D Commerce**, active « Rôle Marchand », renseigne les offres et coche **« Troc automatique par valeur »** si ce vendeur accepte cette règle facultative. Le coffre Conteneur fonctionne toujours. Pour ouvrir la boutique, un joueur **cible le token vendeur avec T**, puis clique H0D Loot. Aucune tuile ni permission de lecture des flags secrets du PNJ n'est nécessaire ; le MJ connecté publie automatiquement la carte privée.

### Règle de troc (opt-in par vendeur seulement)
La règle proposée est **1 point de « Valeur / troc » sur un objet ou de « Valeur unitaire » sur une ressource = 1 jeton du prix de vente**. Cette équivalence est une option explicite à activer par le MJ, non une règle imposée à toute la campagne. Les vendeurs non configurés et les articles sans prix entier ou utilisant une autre monnaie n'acceptent pas le troc automatique. Un prix explicitement réglé à zéro autorise une transaction gratuite uniquement si le vendeur a accepté la règle.

Les prix des offres de la Caravane de la Longue Corde restent ceux du Catalogue (1 à 3 jetons, avec la variante à prix variable exclue jusqu'à définition d'un prix). Le conditionnement des Flèches renforcées ×5 reste inchangé. Chaque action « Troquer » concerne un lot et son prix.

Le joueur choisit son PJ possédé et les quantités d'objets ou ressources valorisés qu'il offre. Le client MJ valide sur le stock canonique l'inventaire réel, les prix, les stocks et les permissions ; **aucune confirmation humaine du MJ**. Les ressources retenues sont déduites du PJ, l'article lui est attribué et le stock du vendeur diminue. Un reçu des ressources remises reste dans `flags.h0d-loot.merchant.barterReceipts` (100 dernières transactions), mais ces ressources ne deviennent pas automatiquement des offres de revente du vendeur. Les piles entièrement épuisées sont supprimées après succès.

**Surpaiement :** aucun rendu de différence. Le joueur reçoit une confirmation distincte indiquant le surplus avant de valider, et le serveur vérifie cet accord. Si l'attribution de l'article ou l'enregistrement du stock échoue, le module tente de restituer la valeur débitée et de retirer l'article créé, puis signale explicitement tout échec de cette restauration.

**Sécurité :** les anciennes commandes « Prendre 1 / Prendre tout » ne permettent plus de récupérer gratuitement des marchandises. Elles restent actives pour les carcasses et les conteneurs de butin. Le vendeur doit être sur la scène du joueur et un MJ connecté reste requis techniquement ; le MJ n'a aucun bouton d'approbation à presser.

**Limites :** cette version gère le **troc en valeur**, pas un portefeuille autonome de jetons ni la négociation des prix. Elle ne détermine pas le prix des offres non chiffrées et ne revend pas automatiquement les objets remis. Les contrôles automatisés ne remplacent pas un test réel en Foundry VTT 14.

---

## v0.6.14 — Carcasses joueur et PM des griffes ordinaires

**Compte joueur :** cibler la carcasse avec **T**, puis cliquer sur **H0D Loot**. Le client MJ actif fournit directement une carte privée partagée au PJ et aux MJ. Aucun bouton d'approbation n'est demandé au MJ. Le joueur choisit ensuite **Prendre 1 / Prendre tout ce type / Tout récupérer** pour son PJ possédé. Les erreurs et les transferts effectivement terminés doivent être notifiés au joueur.

**Prérequis :** un client MJ actif, un butin déjà généré par le MJ, et un personnage avec droits **Propriétaire** pour le joueur. Ces prérequis servent aux permissions Foundry, pas à une approbation manuelle.

**Machines :** une griffe générique est du recyclage de métal : **1 griffe ordinaire donne 1 Plaque métallique (PM)**, et non un objet « Griffe ». Les cartes historiques encore actives sont relues selon cette règle, y compris au prélèvement. Les composants nommés uniques/rares restent des pièces physiques récupérables. Aucune modification des inventaires de PJ déjà existants n'est réalisée.

**Test en situation :** ouvrir la carte avec un PJ, récupérer une ressource en présence du MJ, vérifier l'augmentation de son inventaire et la diminution du stock ; vérifier aussi un Scrapper à griffe générique et une pièce rare nommée. La réussite des tests automatisés ne garantit pas le résultat sur un serveur Foundry v14.

---

## v0.6.13 — Prélèvement immédiat (sans demande au MJ)

Sur un token Conteneur, le joueur cible le coffre (T), ouvre son stock avec H0D Loot et clique sur **Prendre 1** ou **Prendre tout ce type**. **Aucune demande d'approbation et aucune confirmation préalable** ne sont affichées. Le module notifie uniquement le transfert réellement accompli ou une erreur.

Le MJ ne reçoit aucune validation à effectuer. Sa session reste nécessaire techniquement pour enregistrer les changements sur des Actors protégés par Foundry. En **Stock marchand**, la monnaie n'est toujours pas encaissée automatiquement : le retrait est indépendant du paiement, qui reste géré séparément.

Les quantités explicites et le stock de Senn ne changent pas à l'installation. Tests automatisés et contrôles en jeu à distinguer.

---

## v0.6.12 — Coffres et stocks sur tokens (plus de tuiles)

Le **template Conteneur v1.0** de H0D Template Manager utilise le stock `flags.h0d-loot.merchant`, sans Items embarqués. Son fonctionnement repose maintenant directement sur le token du coffre.

**Pour le MJ :** mettre un coffre sur la scène, ouvrir **Stock marchand** depuis sa fiche (ou les contrôles des tokens), activer le rôle Marchand si le mode est « Stock marchand », puis définir ou importer les offres. Sélectionner le token et cliquer sur **H0D Loot — ouvrir ou générer le butin** pour afficher sa carte de stock dans le chat.

**Pour les joueurs :** cibler le coffre avec **T**, puis cliquer sur le bouton **H0D Loot** des contrôles des tokens. Une carte privée partagée avec les MJ présente les articles, prix et quantités, avec les commandes de retrait. Aucune tuile n'est nécessaire.

- **Quantités :** toute quantité absente/vide est interprétée comme **1** (modifiable dans le stock marchand), tandis que **0** et les quantités positives restent inchangées. Les anciennes valeurs absentes ne sont pas réécrites lors du simple affichage.
- **Conditionnement :** la quantité du stock représente le nombre de lots, et non toujours le nombre d’unités. Pour Senn, une offre « Flèches renforcées ×5 » avec quantité **1** remet **5 flèches** au PJ, conformément au conditionnement explicite de H0D Catalogue. Le nom du lot suit l’objet transféré.
- **Butin / Réserve :** « Prendre 1 », « Prendre tout ce type » et « Tout récupérer » peuvent remettre les objets dans l'inventaire du PJ ; les accès restent narratifs et doivent être arbitrés par le MJ.
- **Stock marchand :** « Prendre 1 » et « Prendre tout ce type » remettent les objets, mais **aucune monnaie n'est prélevée**. Le MJ doit arbitrer les achats et ajuster les jetons manuellement. Le retrait global est désactivé dans ce mode.
- **Sécurité :** seuls les PJ possédés par le demandeur sont destinataires, le MJ actif effectue les écritures, le stock est relu à chaque retrait et les demandes concurrentes du même coffre sont sérialisées.
- **Données canoniques :** le transfert exige H0D Equipment Builder actif et une référence exacte pouvant être générée. Si une référence manque ou est incomplète, la prise échoue sans modifier sa quantité ; aucun objet n'est inventé.
- **Compatibilité :** les anciens stocks du marchand et le butin de carcasse persistent. Les tuiles et leurs flags existants ne sont pas effacés, mais l'ancienne interface des tuiles n'est plus activée.

**Tests :** automatisation statique / simulation effectuée ; comportement réel à vérifier avec **Foundry v14**, un compte MJ et un compte joueur. Cette version ne représente pas encore un module d'achat avec paiement automatique.

---

## v0.6.11 — Sources canoniques des marchandises et ressources

**H0D Catalogue v0.1.7 est la référence pour les Items.** H0D Loot reste responsable des états de carcasses, des transferts sécurisés, des RollTables et du commerce. Il ne crée pas un second catalogue.

- L'éditeur de stock marchand propose les références **éligibles** de H0D Catalogue, et non toutes les anciennes entrées Equipment Builder. Les plans incomplets et les objets réservés n'y apparaissent pas.
- Le stock exact Senn continue à être résolu via `getStockResolved` pour conserver ses 21 offres, prix et quantités spécifiques.
- Une ressource correspondante est résolue par clé ou nom exact et type `resource`. Les **nouvelles ressources transférées** utilisent les propriétés CSB du Catalogue quand la correspondance est sûre ; la source compendium reste une source de template et d'image.
- Si aucune référence canonique exacte n'existe, l'ancien circuit bibliothèque/compendium continue sans inventer d'équivalent.
- Les ressources déjà dans les inventaires des PJ **ne sont pas modifiées**. L'historique des prélèvements et les butins persistants restent inchangés.
- `game.modules.get("h0d-loot").api.equipmentCatalogueAudit()` liste les correspondances possibles des ressources historiques.
- Si Catalogue est désactivé, l'éditeur et la récupération disposent du circuit historique comme secours, explicitement identifiable.

Ce raccordement ne rend pas les transactions marchandes automatiques et n'implique pas de migration de fiches.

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

## v0.6.3 — Édition du stock marchand

- Accès depuis la fiche Actor du marchand via l'icône boutique dans l'en-tête (MJ uniquement, si rôle Marchand actif).
- Édition des noms, quantités, prix, monnaies et notes ; ajout et suppression de marchandises.
- Stock persistant en flags, hors encombrement ; stock existant conservé.
- Les références libres peuvent être renseignées ; liaison au Builder Équipement et transferts automatiques prévus dans une étape ultérieure.
- Les modifications sont enregistrées après validation ; le remplacement par le stock Senn exige une confirmation.
- Validation en Foundry v14 encore nécessaire.

## v0.6.2 — Première étape du commerce (MJ)

- Sélectionner un token PNJ puis cliquer sur l'outil **boutique** dans les contrôles de Tokens pour activer le rôle Marchand, choisir une fiche acheteur et consulter le stock.
- Stock stocké dans `flags.h0d-loot.merchant` : **pas d'Items embarqués**, donc pas de contribution à l'encombrement du PNJ.
- Option **Charger le stock Senn** depuis H0D Catalogue : les quantités non précisées restent inconnues, et le remplacement exige confirmation.
- API MJ : `game.h0dMerchant.openMerchant(actor)`, `setMerchantRole(actor,true)`, `setMerchantOffers(actor,offers)`, `assignMerchantBuyer(actor,pj)`, `importCatalogueStock(actor,key)`.
- **Limite** : consultation et préparation uniquement. Aucun paiement, retrait d'objet, transfert ou synchronisation de stock automatique. Le stock reste présent si le rôle Marchand est désactivé.

# H0D Loot v0.6.0 — Récolte cohérente avec le scan et la décision du MJ

## Le principe

Le système ne peut pas deviner ce que le MJ a dit aux joueurs pendant la séance. Désormais, le MJ peut **définir les ressources réellement récupérables** d'une ou plusieurs carcasses de faune, avec une ressource garantie et une note tirée du scan.

Ce réglage ne change **ni le barème de Menace ni les poids** de la table générale ; il restreint les résultats éligibles et remplace un tirage par la ressource garantie.

### Pour les chiens sauvages de la séance

1. Sélectionner le(s) token(s) de chien(s) sauvage(s) dans la scène Foundry.
2. Cliquer sur le nouvel outil **patte de faune — H0D Loot, récolte après scan** dans les outils de Tokens (réservé au MJ), ou utiliser l'API `game.modules.get("h0d-loot").api.configureHarvest()`.
3. Choisir **Récolte dirigée MJ / scan**.
4. **Décocher Viande**, laisser **Peau / fourrure** et éventuellement **Os** autorisés ; choisir **Ressource garantie : Peau / fourrure**. Ajouter une note telle que « Viande de mauvaise qualité ; peau intacte ». Le trophée rare peut également être désactivé.
5. Conserver la case **Corriger aussi le butin déjà généré** pour que la carte existante soit mise à jour sans refaire tous les tirages.

### Comportement

- La règle est enregistrée **sur chaque token sélectionné** : elle survit à la réouverture de la carcasse et à une régénération explicite.
- La **récolte libre** utilise exactement le fonctionnement précédent.
- La **récolte dirigée** tire parmi les résultats autorisés de la RollTable des créatures, en respectant leurs poids. Une ressource garantie occupe d'abord **un tirage de la formule existante** (elle n'est pas une récompense gratuite supplémentaire).
- Le MJ peut cocher « Autres résultats » pour autoriser des résultats personnalisés hors des quatre familles classiques.
- Si la ressource garantie n'existe pas dans la table, le module refuse l'opération et **n'invente pas de nouvelle ressource**.
- Pour un butin déjà généré, les ressources interdites **encore présentes** sont retirées, et la ressource garantie est ajoutée si elle manque. Le reste est conservé ; **pas de nouveau tirage aléatoire**.
- Les **prélèvements déjà transférés** ne sont jamais révoqués. L'inventaire des joueurs et l'historique `claims` restent inchangés. Une ancienne prise peut donc apparaître à quantité zéro comme fait historique.
- Les cartes de butin liées au token sont synchronisées par le système de persistance existant, et les notes de scan sont visibles.
- Le bouton **↻ Régénérer** reste distinct, volontaire et nécessite confirmation. Modifier une règle de récolte n'exécute jamais ce bouton.

### Limites délibérées

- Rien n'est deviné à partir du nom « Chien sauvage » : le MJ décide, comme pour un loup, un sanglier ou un oiseau.
- Aucune modification automatique des ressources de **machines** ou des **inventaires de PNJ/factions**.
- La qualité médiocre de la viande est une **note narrative**, pas un nouvel item ni une règle sanitaire inventée.
- Le réglage n'agit pas sur le générateur manuel sans token : celui-ci continue d'utiliser la table générique jusqu'à ce que des profils plus complets soient validés.
- La récolte dirigée exige une RollTable **avec remise** (les tables H0D par défaut le sont).

---
## 0.5.1 — Génération en série sans fermeture de fenêtre

- La fenêtre reste ouverte après une génération ; conserve le profil, le mode et les champs saisis pour une nouvelle opération.
- Bouton **Exécuter** dans le formulaire et bouton **Fermer** explicite ; protection contre les doubles clics et l'exécution simultanée.
- Affichage du résultat/erreur dans la fenêtre sans la fermer.
- Concerne uniquement le dialogue MJ de **génération manuelle de butin** ; les fenêtres de récupération des joueurs restent inchangées.
- Données et règles de génération inchangées. La fermeture du dialogue n'annule pas un document déjà créé.

# H0D Loot — v0.5.1

Module Foundry VTT v14 pour la campagne Zero Dawn sous **Custom System Builder**.

## Nouveau en 0.2.0

### Carcasses persistantes

Le butin est maintenant enregistré directement sur le **TokenDocument** de la cible. Le token présent sur la carte devient donc la carcasse : aucun Actor « Carcasse » supplémentaire n'est nécessaire.

- le MJ sélectionne une cible et clique sur **H0D Loot** pour générer le butin ;
- si le butin existe déjà, le même bouton le réaffiche sans nouveau tirage ;
- les joueurs ciblent une carcasse avec **T**, puis cliquent sur **H0D Loot** pour recevoir une vue privée de son contenu ;
- les prélèvements sont validés par le MJ et mettent à jour l'état persistant de la carcasse.

### Régénération explicite

Le raccourci `Maj + clic` a été supprimé. Un second bouton MJ **↻ H0D Loot** régénère volontairement le butin des tokens sélectionnés, après confirmation.

### Humanoïdes : possessions réelles

Les fiches `H0D_Creature` dont `H0D_Creature_Type` vaut `PNJ` ou `Faction` ne reçoivent plus de loot animal aléatoire. Le module expose les véritables Items présents sur leur fiche :

- armes (`O6qwtv7ozECILPHV`) ;
- armures (`dEeBbuthkI0CVMa3`) ;
- objets et munitions (`H0DObjTpl0000001`) ;
- ressources (`H0DResTpl0000001`).

Les attaques naturelles évidentes comme Poings, Morsure, Griffes ou Crocs sont ignorées par défaut. Le réglage peut être désactivé.

Les objets transférés sont clonés depuis l'Item réellement présent sur le PNJ au moment de la prise. Ils sont placés dans le stockage `PJ` et les états « actif/équipé » sont neutralisés pour éviter une activation automatique.

## Machines et créatures

Le système précédent reste en place :

- barème Menace 1 → `1d3` jusqu'à Menace 10 → `3d6` ;
- RollTables éditables pour machines et faune ;
- pièces rares de machine intactes/détachées ;
- Compendium partagé comme source officielle des ressources H0D ;
- empilement automatique de `H0D_Ressource_Quantite` ;
- boutons **Prendre 1**, **Tout ce type** et **Tout récupérer**.

## Compendium de ressources

Par défaut :

`forge-vtt-shared-compendiums-h0d_compendium.item-1-item`

Le diagnostic reste accessible avec :

```js
const d = game.modules.get("h0d-loot").api.diagnose();
console.log(d);
```

## Installation / mise à jour Forge

Release GitHub : `v0.2.0`

Assets de la release :

- `module.json`
- `h0d-loot.zip`

Manifest permanent :

`https://github.com/freeberserk/h0d-loot/releases/latest/download/module.json`




## Récupération autonome — v0.4.0

Le joueur cible une carcasse avec **T**, ouvre **H0D Loot**, puis utilise **Prendre 1**, **Tout ce type** ou **Tout récupérer**.

Le destinataire est résolu automatiquement dans cet ordre :

1. PJ actuellement contrôlé par le joueur ;
2. personnage Foundry assigné à l'utilisateur ;
3. unique PJ possédé présent sur la scène ;
4. unique PJ possédé dans le monde ;
5. choix par le joueur s'il possède plusieurs PJ possibles.

Le MJ n'a plus à assigner manuellement le butin. Son client reste l'autorité technique qui sécurise et écrit la transaction sur la carcasse persistante.

## Composants de machine détériorés

La récupération des pièces détachables suit désormais ces règles :

- **Détachée, PV > 0** : la pièce elle-même est récupérable comme objet de craft, avec son état et ses PV d'origine conservés en métadonnées.
- **Détachée, 0 PV** : la pièce est récupérable comme **composant détérioré** et fournit en plus **1 ressource secondaire**.
- **Détruite** : pas de composant récupérable par cette règle.

Récupération secondaire automatique :

- réservoirs / bonbonnes / sacs de fluide → fluide élémentaire correspondant ;
- batteries / réacteurs / générateurs → cellule d'énergie faible ;
- optiques / radars / capteurs → lentilles optiques ;
- électronique / modules / relais → circuit ancien abîmé ;
- structure / griffes / plaques / membres rigides → plaques métalliques ;
- éléments souples / stabilisateurs / câblages → fibres synthétiques ;
- cœurs / noyaux → noyau de machine selon la catégorie de la machine.

Si un réservoir ne permet pas d'identifier son élément, H0D Loot le laisse volontairement à arbitrer au lieu d'inventer un fluide.


## Rapport privé MJ — composants détruits

Pour une machine, une pièce détachable dont l'état final est **Détruite** ne produit rien :
ni objet récupérable, ni récupération secondaire.

À la génération du butin, H0D Loot envoie toutefois aux MJ un message privé de contrôle listant ces pièces avec leurs PV finaux et la mention **aucun rendement**.

Ce rapport est purement informatif : il n'a aucun bouton de prise et n'apparaît jamais côté joueurs.
Il sert à vérifier visuellement la fin de la chaîne **création → PV → état → loot**.
