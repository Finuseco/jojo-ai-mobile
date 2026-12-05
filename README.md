# JoJo AI Mobile

Application React Native / Expo Android et iOS, séparée du dépôt Next.js JoJo AI.
Version 0.3 : connexion plein écran, retour OAuth sécurisé, navigation Plus et chat multimédia.
 accueil chat avec raccourcis, historique dans le menu, projets, bibliothèque, édition des fichiers, propositions de
l'assistant, connecteurs IA et menu de compte en composants React Native.
La WebView est réservée à l'aperçu du projet : elle ne charge plus le studio web.

Les routes JoJo AI existantes partagent les mêmes comptes, conversations, fichiers,
crédits et connexions GitHub. La progression affichée décrit les fichiers proposés
par le serveur ; elle ne prétend pas qu'une commande a été exécutée par l'assistant.
Les commandes utilisateur passent par le worker existant et ses restrictions.

## Déployer le pont mobile

Dans le dépôt serveur JoJo-AI, appliquer `migrations/20261203_mobile_sessions.sql`
à la base existante, puis compiler et redémarrer le serveur. Aucune nouvelle clé
fournisseur n'est nécessaire. Ne pas appliquer cette migration dans le dépôt mobile.

Appliquer également `migrations/20261204_mobile_authorization.sql` dans JoJo-AI.
Les quatre boutons ouvrent la connexion du portail CashPay dans le navigateur système.
Après vérification du profil et consentement, un code à usage unique revient à
`jojoai://auth` ; il est échangé avec une preuve PKCE conservée dans SecureStore.
Le jeton mobile expire après 30 jours et n'est pas injecté dans les aperçus.
Google utilise la configuration existante du portail ; GitHub et Facebook utilisent
les nouveaux paramètres documentés dans `docs/JOJO-SOCIAL-LOGIN.md` du portail.
Les migrations et configurations doivent être déployées avant d'utiliser ce parcours.

## Fonctionnalités et limites vérifiables

- Chat natif dès l’accueil, historique existant dans le menu, choix du fournisseur/modèle et crédits ou clé personnelle.
- Images, logos et visuels publicitaires via la génération PNG réelle du serveur, soumis à validation.
- Suivi réel des chemins de fichiers en préparation, puis examen et acceptation/rejet des propositions.
- Bibliothèque : lecture, édition avec contrôle de version et aperçu des images usuelles.
- GitHub : import confirmé, comparaison des fichiers, récupération par fusion et push confirmé.
- Aperçu : fichiers HTML locaux isolés et site construit par le worker ; erreurs et journaux consultables.
- Connecteurs IA : configuration des fournisseurs déjà pris en charge par le backend.
- Android natif : une session d'émulation et un APK restent nécessaires ; aucun faux émulateur.

Les modèles proposés viennent du serveur ; vidéo/audio et souscriptions ne sont pas annoncés comme actifs sans service réel.

Les pièces jointes (images, PDF, texte) et la dictée vocale utilisent les routes du serveur.
La transcription nécessite une clé OpenAI compatible et laisse le texte modifiable avant envoi.
Le bouton Traduire prépare une demande à l'assistant ; il ne prétend pas traduire hors ligne.
Cette version n'inclut pas encore la parité complète avec le web : export ZIP natif,
mémoire dédiée, catalogue de plugins tiers et diffusion
d'un émulateur Android ne sont pas intégrés. Les importations JavaScript complexes
et les backends nécessitent un déploiement du worker, plutôt qu'un HTML autonome.
Les tests de contrat et bundles ne remplacent pas la validation sur appareil avec
le serveur déployé, une base réelle et un fournisseur IA configuré.

## Démarrer

Node.js 22 et npm sont recommandés. Le lockfile fixe les dépendances compatibles
avec le modèle TypeScript officiel d'Expo utilisé pour cette version.

```bash
npm ci
npm start
```

Ouvrir sur un appareil compatible avec la version d'Expo utilisée, ou créer une
build de développement. Le backend doit être accessible en HTTPS. Il n'y a aucune
variable secrète à copier du VPS vers ce projet.

```bash
npm run typecheck
npm test
npm run bundle
```

La dernière commande produit les bundles JavaScript/Hermes Android et iOS. Ce ne
sont PAS des APK/IPA : ils ne prouvent pas qu'un appareil a exécuté l'application.

## Compiler Android

Avec Android SDK, JDK et les licences Android configurés :

```bash
npx expo prebuild --platform android
npx expo run:android
```

`prebuild` génère les sources Android, dont `android/app/src/main/AndroidManifest.xml`
et les ressources XML. L'interface React Native se développe dans `App.tsx`,
pas en XML Android. Les dossiers natifs sont générés et ignorés par Git ; les
réglages durables doivent rester dans `app.json` et, si besoin, des plugins Expo.

Dans GitHub Actions, lancer manuellement **Mobile verification and Android APK**
et cocher `build_android`. Le workflow compile `assembleRelease` et propose un APK
avec la clé de test du projet généré. Une build signée pour Google Play nécessite
une clé de publication protégée ; ne publier jamais cette clé dans Git.
Aucun workflow payant ni service cloud de build n'est lancé automatiquement.

## Compiler iOS / EAS

Sur macOS avec Xcode et CocoaPods :

```bash
npx expo prebuild --platform ios
npx expo run:ios
```

Pour EAS Build, connecter votre compte Expo, initialiser le projet EAS puis utiliser
les profils de `eas.json`. Le profil preview Android produit un APK ; le profil
preview iOS vise un simulateur. La production iOS nécessite compte Apple, identifiant
d'application, équipe et certificats. Ubuntu ne produit pas une IPA Xcode officielle.
Les identifiants initiaux sont `com.cashpay.jojoai` ; les confirmer avant publication.

## Fonctionnement et limites vérifiables

- Accueil natif, trois onglets, retour matériel Android et actualisation confirmée.
- Studio maintenu en mémoire lors des changements d'onglet ; aucune injection de
  code ou pont permettant aux pages de lire des secrets natifs.
- Portail SSO existant conservé dans la WebView, cookies HttpOnly gérés par le serveur.
  Les liens HTTPS externes s'ouvrent dans le navigateur, les schémas dangereux sont
  bloqués. Les fenêtres OAuth externes ne sont pas un mécanisme natif de connexion.
- Erreurs réseau/HTTP et interruption du moteur affichées avec reprise ; progression
  issue de la WebView, sans fausse validation de compilation de projet.
- Les permissions micro/médias larges sont désactivées dans cette première version.
  La dictée, caméra, téléchargements authentifiés et partages natifs doivent être
  intégrés et testés avant de promettre la parité complète. Les sélecteurs de fichiers
  web dépendent des capacités de la WebView de l'appareil.
- Les fournisseurs interdisant la connexion embarquée exigent une intégration OAuth
  native avec retour sécurisé. Le SSO CashPay doit être validé sur des appareils réels.
- Un abonnement/achat intégré et la conformité aux règles App Store/Play Store ne
  sont pas livrés. Une application avec contenu web intégré n'est pas automatiquement
  acceptée par les stores.

## Validation de cette livraison

TypeScript, tests de politique de navigation et export des bundles Android/iOS
exécutés localement. Voir `docs/VALIDATION.md` pour l'état exact de la génération
native. Pas de résultat d'installation sur téléphone ou de signature Apple inventé.

Le backend source de référence : https://github.com/Finuseco/JoJo-AI,
branche `codex/android-appview-webview`, commit `d170025` au démarrage du projet.
La création de ce dépôt ne modifie pas le dépôt web ni les services du VPS.

## Palette et connexion 0.3.3

La palette reprend le bleu principal de `cashpay-api/src/app/globals.css`
(`hsl(222.9 65.5% 15.1%)`, environ `#0d1b40`) et ses surfaces gris bleuté.
Le portail développeur possède une palette violette distincte ; elle n'est pas
utilisée ici. L'accent orange n'est pas repris dans les décors de connexion.
Le login est composé en plein écran : volumes vectoriels, panneau arrondi,
CashPay principal et trois connexions sociales. Les routes d'authentification
et la protection du consentement restent celles de la version précédente.
Les captures de composants React Native Web ne remplacent pas un test sur appareil.

## Connexion 0.3.4 — référence bleu nuit / violet

Le login utilise désormais le dernier modèle demandé : fond bleu nuit/violet,
panneau translucide, logo centré au-dessus des quatre boutons sociaux. Aucun
formulaire de mot de passe fictif n'est ajouté. Le démarrage natif utilise
expo-splash-screen avec le logo centré et un fond #060e20 ; le chargement de
session conserve la même identité. Le plugin expo-status-bar configure les
icônes système claires au démarrage. Les autres routes de session sont inchangées.
