# Migration progressive

1. Valider sur Android et iPhone : connexion CashPay, expiration de session,
   navigation, ouverture de projet, chat avec crédits/clé personnelle, édition,
   GitHub OAuth/pull/push, WebView de projet et reconnexion après coupure réseau.
2. Ajouter un contrat d'authentification mobile (OAuth authorization code + PKCE,
   sessions révocables) au backend avant des appels API depuis des écrans natifs.
   Ne pas extraire les cookies HttpOnly ou réutiliser des jetons dans les URL.
3. Remplacer la liste des projets et le chat par des écrans React Native. Réutiliser
   les API et types métier ; ne pas copier les secrets, PostgreSQL, Next.js Server
   Actions ni les workers de compilation dans l'application.
4. Introduire sélection/partage/téléchargement de fichiers natifs et dictée avec
   permissions explicites. Préserver le contrôle des modifications non enregistrées.
5. Conserver la WebView pour les aperçus d'applications web. Android AppView reste
   un émulateur distant réel quand le serveur d'émulation est configuré.
6. Tester accessibilité, tablette, rotation, clavier, interruptions et performances,
   puis préparer les signatures et les distributions TestFlight/Play internes.

React Native partage principalement TypeScript et composants natifs entre Android
et iOS. Les manifestes Android XML et réglages iOS restent spécifiques à la plateforme.
