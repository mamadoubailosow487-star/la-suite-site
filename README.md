# La suite — comprendre les études après le bac général

Un site d’information statique, conçu pour s’ouvrir sur téléphone et ordinateur. Il n’y a ni compte, ni profil à remplir, ni base de données. Seul le thème clair ou sombre choisi est mémorisé localement dans le navigateur ; aucune information personnelle n’est demandée.

## Voir le site en local

1. Ouvre le dossier `la-suite-site`.
2. Pour un aperçu fiable, lance un petit serveur local dans ce dossier (par exemple `python -m http.server 8000`), puis ouvre `http://localhost:8000` dans ton navigateur. Tu peux aussi ouvrir `index.html` directement.
3. Utilise les liens du menu pour parcourir les autres pages. Le serveur local permet au navigateur de partager correctement le thème choisi entre les pages.

Le site s’appuie sur HTML, CSS et un petit script JavaScript. Il n’a pas besoin d’installation ou de compilation. Il n’y a pas de police ni de service distant à charger pour afficher les pages. Le parcours Parcoursup, le graphe interactif des parcours post-bac et l’explorateur de spécialités fonctionnent dans le navigateur. Aucun profil ou choix n’est envoyé ou enregistré ; seul le thème choisi est conservé localement pour garder le même affichage entre les pages.

## Pages du site

- `index.html` — accueil et porte d’entrée vers les explications.
- `formations/index.html` — panorama des grandes familles de formations.
- `formations/universite.html` — licence, master, doctorat, DEUST, santé, professorat et parcours renforcés.
- `formations/cursus-courts.html` — BTS, BTSA, BTSM, BUT, licence professionnelle, DN MADE, DCG et bachelor agro.
- `formations/prepas.html` — CPGE, les deux sens de CPES, CUPGE et PaRéO.
- `formations/ecoles.html` — panorama des écoles spécialisées.
- `formations/ecoles-ingenierie-commerce.html` — écoles d’ingénieurs et de commerce.
- `formations/ecoles-sante-social.html` — études médicales, paramédicales et sociales.
- `formations/ecoles-arts-architecture.html` — écoles d’art, design, architecture et audiovisuel.
- `formations/ecoles-autres-domaines.html` — IEP, vétérinaire, sport et autres voies.
- `organiser.html` — lieux d’études, rythme, admissions, niveaux, diplômes, reconnaissance, alternance et frais.
- `lexique.html` — définitions avec une recherche rapide.
- `parcoursup-2027.html` — calendrier, vœux, dossier, réponses et ressources de la procédure 2027.
- `carte-etudes.html` — graphe interactif des voies post-bac, de leurs durées repères et des passerelles possibles.
- `specialites.html` — explorateur de domaines d’études à partir des spécialités de Première et Terminale.
- `assets/` — feuille de style et interactions communes.

## Publier avec GitHub et Cloudflare Pages

Le site est statique : il ne demande ni serveur applicatif ni compilation. Le dépôt GitHub peut être relié au projet Cloudflare Pages. Quand cette intégration est active, Cloudflare récupère automatiquement les changements poussés sur la branche de production configurée (indiquée ici comme `main`) et publie une nouvelle version. Un commit local seul ne déclenche pas de publication : il faut aussi pousser le commit vers GitHub.

Après avoir modifié et vérifié le site, le cycle habituel est :

```powershell
git status
git add -A
git commit -m "Décrire la mise à jour"
git push origin main
```

Remplace `main` par le nom de la branche de production affichée dans les réglages Cloudflare si elle est différente. Dans Cloudflare Pages, vérifie que le bon dépôt GitHub est connecté, que la branche de production est correcte et que le répertoire publié contient `index.html`. Le site étant sans compilation, aucune commande de build n’est nécessaire.

Pour vérifier le dépôt local, utilise `git remote -v` et `git branch --show-current`. Si aucun remote n’est affiché, le dossier local n’est pas relié à GitHub par Git ; récupère d’abord l’URL exacte du dépôt dans GitHub et configure le remote `origin`. Si la branche locale et celle du dépôt distant ne correspondent pas, vérifie leur historique avant de pousser au lieu de renommer ou remplacer une branche à l’aveugle.

Après publication, le site est accessible publiquement à l’adresse fournie par Cloudflare. N’ajoute pas de données personnelles, de mots de passe ou de documents privés dans ce dossier.

## Contenu et mises à jour

Les pages expliquent les principales voies nationales après un bac général. Elles ne recensent pas chaque formation locale : les mentions, places, conditions d’accès, frais et diplômes varient selon les établissements. Les sources officielles sont indiquées sur les pages concernées. Les réformes de santé et de formation des enseignants sont signalées avec l’année de rentrée à laquelle elles se rapportent.

Le plan éditorial se trouve dans `PLAN-CONTENU.md`. Les dates Parcoursup et les informations de rentrée doivent être revérifiées avant chaque nouvelle procédure.
