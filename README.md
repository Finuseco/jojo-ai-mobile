# JoJo AI Mobile

Application React Native / Expo Android et iOS, séparée du dépôt Next.js JoJo AI.
Première version progressive : accueil, navigation et aide natifs ; studio réel
chargé dans une WebView sécurisée. Le chatbot, les projets, les fichiers, GitHub,
les crédits et les aperçus utilisent l'application existante :
https://ai.cashpay-all.com/dashboard

Aucune donnée fictive, aucun serveur copié dans le téléphone, aucune clé API
embarquée. Le studio n'est pas encore une réécriture native. Son affichage suit
la version réellement déployée sur le VPS. Le téléphone utilise les mêmes projets
et comptes que le web après connexion, mais possède son propre stockage de cookies.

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
