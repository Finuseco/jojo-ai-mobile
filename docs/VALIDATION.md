# Validation initiale — 29 novembre 2026

- Dépendances installées à partir du modèle officiel Expo TypeScript, lockfile inclus.
- Vérification TypeScript réussie.
- Tests de navigation réussis : studio/SSO, OAuth GitHub, liens externes et schémas
  interdits, distinction des aperçus intégrés.
- Bundles Hermes Android et iOS exportés avec Metro, avec le véritable logo JoJo AI.
- Génération Android `expo prebuild` réussie : projet Gradle, Kotlin, manifeste XML,
  ressources et identifiant com.cashpay.jojoai.
- Pas d'Android SDK installé dans cet environnement. Aucune compilation Gradle APK
  ni installation interactive sur téléphone/émulateur n'est déclarée validée.
- Pas de macOS/Xcode ici : aucune compilation IPA ni exécution iPhone validée.
- Le workflow GitHub Android est fourni mais n'est pas exécuté à la création du dépôt.

À réaliser avant une distribution : connexion SSO réelle, édition/enregistrement,
chat et facturation, WebView de projet, import/export de fichiers, rotation, retour
Android, reprise réseau, cookies après redémarrage et signature des builds.
