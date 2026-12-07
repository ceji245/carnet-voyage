# Carnet de voyage V5

## Tester et installer
Décompresser, ouvrir le Terminal dans ce dossier, lancer `python3 -m http.server 8000`, ouvrir http://localhost:8000. Garder la même origine et le même navigateur pour conserver les données V4. Exporter une sauvegarde avant toute mise à jour.
Pour iPhone : publier les fichiers de ce dossier sur un hébergement statique HTTPS (GitHub Pages, Netlify, etc.). Ouvrir l'URL dans Safari, Partager, Sur l'écran d'accueil. Importer le JSON exporté du Mac sur l'iPhone. Le stockage local est distinct par origine et appareil.

## Import
Bouton Importer : CSV, XLSX/XLS (première feuille), JSON exporté par le carnet, ou noms un par ligne. Colonnes : Nom, Pays, Région, Catégorie, Statut, Latitude, Longitude, Dates, Commentaire. Dates ISO AAAA-MM-JJ séparées par |. Les coordonnées sont facultatives si le géocodage est configuré. Les valeurs par défaut complètent les champs absents. Prévisualiser, choisir les résultats géographiques, puis importer. Les doublons (nom, pays, catégorie, région compatible) sont ignorés, pas fusionnés. Maximum 500 lignes par lot. Les lignes invalides sont signalées. L'import JSON ajoute les lieux absents, il ne remplace pas le carnet.

## Géocodage
Créer une clé sur https://myprojects.geoapify.com/ et la saisir dans Importer. Vérifier les quotas et restrictions du plan, restreindre la clé aux origines de l'application si possible. Les noms et localisations sont transmis à Geoapify après confirmation, jamais les commentaires ni les dates. Choisir un résultat pour chaque lieu sans coordonnées ; les lieux non résolus ne sont pas importés. Attribution : Powered by Geoapify, données OpenStreetMap contributors (https://www.openstreetmap.org/copyright).

## Google Drive
1. Dans https://console.cloud.google.com/ créer un projet et activer Google Drive API.
2. Configurer Google Auth Platform (écran de consentement), ajouter son compte comme utilisateur test si nécessaire.
3. Créer un client OAuth de type Application Web. Ajouter les origines JavaScript autorisées : http://localhost:8000 et l'origine HTTPS définitive (sans chemin).
4. Copier l'identifiant client (pas de secret) dans Sauvegarde. Autoriser l'accès drive.file. Le bouton Sauvegarder crée un fichier JSON distinct dans Drive. Restaurer liste les fichiers créés par cette application et demande confirmation avant remplacement. Utiliser le même client OAuth sur les appareils. Une nouvelle connexion peut être nécessaire si le jeton expire.

## Limites
Stockage localStorage V4 conservé, pas de migration IndexedDB. Sauvegardes Drive manuelles, pas de synchronisation automatique. Les cartes et bibliothèques externes nécessitent une connexion ; le cache PWA ne garantit pas une utilisation intégralement hors ligne. Le géocodage et OAuth nécessitent une configuration personnelle et n'ont pas été testés en conditions réelles. Syntaxe JS vérifiée uniquement. Les limites géographiques V4 restent inchangées.

## V6 — iPhone
Remplacer les fichiers sur GitHub sans supprimer la PWA. Vérifier V6 dans le titre. Sauvegarde > Exporter et partager : choisir Drive si disponible, sinon Fichiers puis transférer le JSON. Vérifier la copie. OAuth est préchargé et déclenché directement au clic, mais reste dépendant d’iOS. Le partage ne confirme pas une sauvegarde Drive. La clé de stockage reste inchangée.
