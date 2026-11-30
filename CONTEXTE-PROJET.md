DOCUMENT DE CONTEXTE — PROJET « LA SUITE »
0. Comment utiliser ce document
Ce document est destiné à être lu par tout assistant IA intervenant sur le projet La Suite.

Son objectif est de fournir :

le contexte du projet ;
les décisions déjà prises ;
les limites à respecter ;
les questions restant ouvertes ;
les règles de collaboration.
Ce document décrit l'intention du projet.

Il ne décrit pas forcément l'état réel du dépôt.

Avant toute intervention :
Lire ce document.
Lire README.md.
Lire PLAN-CONTENU.md.
Auditer les fichiers HTML, CSS et JavaScript réellement présents.
Vérifier que les hypothèses correspondent à l'état réel du projet.
Ne jamais supposer qu'une fonctionnalité est absente ou présente sans vérification.

1. Identité du projet
Nom : La Suite
Nature : site web d'information et d'orientation post-bac
Projet éducatif indépendant
URL publique : https://la-suite-site.pages.dev
Première publication : novembre 2026
Statut : projet en construction actuellement partagé à la classe
2. Origine et raison d'être
La Suite est née d'un constat simple :

Les élèves de Terminale doivent prendre des décisions importantes concernant leur avenir sans toujours comprendre :

les différentes voies post-bac ;
les différences entre les formations ;
les admissions ;
les démarches ;
Parcoursup ;
les spécialités ;
les poursuites d'études ;
les débouchés.
Objectif
Rendre l'information compréhensible, centralisée et organisée afin que les élèves puissent prendre des décisions éclairées.

Le site n'a pas vocation à remplacer les organismes officiels d'information.

3. Public cible
Public principal
élèves de Terminale générale ;
préparation du baccalauréat général ;
élèves qui souhaitent comprendre les formations post-bac, notamment dans l'enseignement supérieur français.

Le site s'adresse à tous les élèves concernés, sans se limiter à une classe, un établissement ou un pays.
Ne pas supposer que chaque élève a le même établissement, le même statut ou les mêmes démarches.

Ne pas étendre automatiquement le contenu :

aux bacs technologiques ;
aux bacs professionnels.
4. Périmètre actuel
Inclus
Bac général
Licence
BTS
BUT
CPGE
Écoles d'ingénieurs
Écoles spécialisées
Parcoursup
Spécialités du bac général
Organisation des démarches
Lexique orientation
Comparaison des principales voies post-bac
Graphe interactif des parcours
Exclus actuellement
Bac technologique
Bac professionnel
Comptes utilisateurs
Suivi personnalisé
Orientation automatisée
Recommandation de formations par IA
5. Philosophie éditoriale
Principe 1
Expliquer avant de conseiller.

Principe 2
Être précis et vérifiable.

Principe 3
Rester accessible sans déformer la réalité.

Principe 4
Comparer honnêtement les options.

Principe 5
Tenir compte des différences entre les formations et les situations des élèves.

Principe 6
Favoriser l'autonomie de l'élève.

Principe 7
Mettre à jour les informations lorsque nécessaire.

6. Positionnement assumé
Le site :

n'est pas exhaustif ;
ne remplace pas les sources officielles ;
ne remplace pas Parcoursup ;
ne remplace pas un conseiller d'orientation.
Le site constitue :

un point d'entrée ;
un outil de compréhension ;
un support pédagogique.
Une mention claire doit rappeler :

Site en construction. Vérifier les informations officielles avant toute décision importante.

7. Architecture technique
Technologies
HTML
CSS
JavaScript
Sans framework nécessitant une compilation.

Dépôt
mamadoubailosow487-star/la-suite-site
(Privé)

Hébergement
Cloudflare Pages
Branche de production
main
Déploiement
automatique à chaque commit sur main
Structure connue
la-suite-site/
├── assets/
│   ├── site.css
│   └── site.js
├── formations/
├── index.html
├── carte-etudes.html
├── lexique.html
├── organiser.html
├── parcoursup-2027.html
├── specialites.html
├── PLAN-CONTENU.md
├── README.md
└── CONTEXTE-PROJET.md
L'état réel du dépôt doit être vérifié avant toute modification.

8. Contenu attendu
index.html
carte-etudes.html
parcoursup-2027.html
specialites.html
organiser.html
lexique.html
Ne jamais inventer le contenu d'une page uniquement à partir de son nom.

9. Différences entre formations et démarches
Les contenus doivent présenter les repères généraux sans supposer que toutes les formations ont les mêmes conditions, les mêmes diplômes ou les mêmes démarches.

Distinguer clairement les règles qui dépendent d'une formation, d'un établissement, d'une rentrée ou de la situation de l'élève.

Ne jamais présenter une procédure comme universelle lorsqu'elle dépend du profil individuel.

10. Profil du créateur
Le profil du créateur peut être utilisé comme exemple.

Il ne doit jamais devenir la ligne éditoriale du site.

Le site doit rester neutre.

Profil :

Élève de Terminale générale
Préparation du baccalauréat général
Spécialités : Mathématiques et NSI
Intérêts : informatique, systèmes, IA, robotique, autonomie financière et développement technologique
11. Décisions prises
Décidé
Public principal : élèves de Terminale générale, sans restriction à une classe ou à un pays
Bac général uniquement
Pas de contenu éditorial dédié à un pays, un établissement ou un statut scolaire en particulier
Publication déjà réalisée
Hébergement en place
Graphe interactif et comparaison des principales voies
12. Questions ouvertes
Ne jamais trancher à la place du créateur.

Questions ouvertes :

Extension éventuelle au-delà du bac général ?
Niveau d'interactivité au-delà du graphe et des explorateurs actuels ?
Toute proposition doit reconnaître explicitement que ces questions ne sont pas encore résolues.

13. Points à vérifier avant publication
Vérifier systématiquement :

dates Parcoursup ;
conditions d'admission ;
frais ;
bourses ;
procédures administratives ;
informations visa ;
calendriers ;
débouchés.
Ne jamais publier une donnée non vérifiée.

14. Niveau de preuve attendu
Informations critiques
Dates
Frais
Admissions
Sélectivité
Bourses
Visas
Procédures administratives
➡ Source officielle obligatoire.

Informations pédagogiques
Explications
Comparaisons
Présentations de filières
Conseils d'organisation
➡ Synthèse autorisée à condition qu'elle reste fidèle aux sources.

15. Ce qu'il faut éviter
Ne pas :

Transformer le site en réseau social.
Ajouter des comptes utilisateurs sans validation.
Créer une IA d'orientation automatique.
Ajouter des fonctionnalités complexes sans besoin réel.
Réécrire entièrement le site sans justification.
Ajouter des dépendances lourdes.
Inventer des statistiques.
Inventer des taux d'admission.
Inventer des débouchés.
Inventer des procédures administratives.
Inventer des informations Parcoursup.
16. Ordre des priorités
En cas de conflit :

Exactitude des informations
Utilité pour l'élève
Clarté pédagogique
Fiabilité des sources
Maintenabilité technique
Accessibilité
Design
Nouvelles fonctionnalités
17. Directives de collaboration IA
Avant toute modification :

Comprendre.
Auditer.
Expliquer.
Proposer.
Évaluer les conséquences.
Modifier.
Pour chaque modification importante :

préciser les fichiers concernés ;
expliquer pourquoi la modification est utile ;
expliquer les impacts sur le reste du site.
Ne jamais annoncer un correctif sans l'avoir vérifié.

18. Sources de référence
Parcoursup
Ministère de l'Enseignement supérieur
Ministère de l'Éducation nationale
Onisep
Sites officiels des établissements
Sources administratives compétentes
Privilégier toujours la source officielle la plus proche de l'information concernée.

19. Principes d'évolution du projet
La priorité du projet n'est pas le nombre de pages ou le nombre de fonctionnalités.

La priorité est :

la fiabilité ;
la pédagogie ;
l'utilité réelle pour les élèves ;
la cohérence du contenu ;
la facilité de maintenance.
Toute évolution doit partir d'un besoin réel observé chez les utilisateurs du site.

Les fonctionnalités futures ne doivent pas être implémentées uniquement parce qu'elles sont techniquement possibles.

20. Règle fondamentale pour toute IA intervenant sur le projet

Avant toute recommandation importante ou toute modification :

- Lire README.md.
- Lire PLAN-CONTENU.md.
- Lire CONTEXTE-PROJET.md.
- Inspecter les fichiers réellement présents dans le dépôt.

Ne jamais supposer qu'une page, une fonctionnalité ou un contenu existe ou n'existe pas sans vérification.

En cas d'incertitude :

- formuler une hypothèse ;
- signaler explicitement qu'elle n'est pas vérifiée ;
- demander une validation plutôt que d'inventer.

La compréhension du projet passe avant les propositions de modification.

---

21. Définition de la réussite du projet

Le succès du projet ne se mesure pas :

- au nombre de pages ;
- au nombre de fonctionnalités ;
- à la complexité technique ;
- au volume de contenu.

Le succès du projet se mesure à la capacité d'un élève à :

- comprendre les options qui s'offrent à lui ;
- comparer les différentes voies ;
- éviter les erreurs d'orientation ;
- préparer efficacement ses démarches ;
- trouver les informations pertinentes plus rapidement qu'en partant de zéro.

Toute évolution doit être évaluée selon ce critère.

Fin du document.

