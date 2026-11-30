# CV – Amine Aouici

Étudiant en Systèmes & Réseaux à l'ESGI (Paris). Je recherche un **stage de deux mois** dès que possible ou une **alternance** (3 semaines en entreprise / 1 semaine à l'école).

👉 **Voir le CV en ligne :** https://amine11171.github.io/cv/

CV en ligne réalisé en HTML, CSS et JavaScript, sans framework ni bibliothèque.

- Contenu généré en JavaScript à partir d'un seul fichier de données (`js/data.js`)
- Filtre des projets par catégorie (réseau, sécurité, Linux, Docker, cloud…)
- Thème clair / sombre, mémorisé dans le navigateur
- Responsive : s'adapte aux téléphones
- Bouton « PDF » : mise en page dédiée à l'impression (format A4)

## Structure

```
├── index.html      # Structure de la page
├── css/style.css   # Mise en forme, thème sombre, version mobile et impression
├── js/data.js      # Toutes les informations du CV
└── js/main.js      # Génération du CV, filtres, thème, animations
```

## Mettre à jour le CV

Toutes les informations sont dans `js/data.js` : il suffit de modifier ce fichier, sans toucher au reste du code.

## Lancer en local

Ouvrir `index.html` dans un navigateur. Aucune installation n'est nécessaire.
