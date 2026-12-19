# Site CAPTN

Site statique : aucun outil à installer, aucun coût.

## Modifier le contenu
Ouvre `data.js` : équipe, planning, replays, postes, liens. Change les textes, enregistre. Le reste du site se met à jour tout seul.
Les photos de l'équipe vont dans le dossier `assets/` (puis écris leur nom dans `data.js`).

## Mettre en ligne gratuitement (GitHub Pages)
1. Crée un compte sur github.com, puis un nouveau dépôt public (ex. `captn-site`).
2. Envoie-y tous les fichiers de ce dossier (bouton « Add file » > « Upload files »).
3. Dans le dépôt : Settings > Pages > Source : « Deploy from a branch », branche `main`, dossier `/ (root)`.
4. Après une minute, le site est en ligne sur `https://TON-PSEUDO.github.io/captn-site/`.

## Donner l'accès à d'autres personnes
Settings > Collaborators (ou, mieux, crée une « Organisation » GitHub gratuite et ajoute des membres avec le rôle « Write »). Pour plus de sécurité : active la protection de la branche `main` pour que les changements passent par une validation.

## Nouveautés du design
- Image de fond de l'accueil : mets une photo dans `assets/` et écris son nom dans `heroImage` (data.js).
- Chiffres clés de l'accueil : section `stats` de data.js (remplace les exemples ou vide la liste pour la masquer).
- Si ton `data.js` en ligne est déjà rempli, garde-le : ajoute juste `stats` et `heroImage`, ou ignore-les (le site fonctionne sans).
