# Portfolio — Xian (NCT)

Site portfolio statique, sans dépendance, publié sur GitHub Pages.

**Creative Technologist** — finance offline-first, systèmes embarqués, interfaces minimalistes.

**[▶ Voir le site](https://xian005.github.io/portfolio/)** · **[Code source](https://github.com/XIAN005/portfolio)**

---

## Aperçu

- Page unique : hero, neuf projets filtrables, à propos, contact.
- Design éditorial : typographie serif, palette papier/encre, accents vert profond.
- Grille éditoriale : Gourdes², MacroEdge et Modular Grid ouvrent chaque mouvement en bannière pleine largeur, visuel et texte côte à côte. Les six autres projets forment des rangées de trois cartes compactes ; en tablette, la dernière carte avant une bannière occupe toute la rangée, et tout s'empile sur mobile.
- Captures réelles des démos, complétées par des visuels CSS pour les projets sans capture exploitable.
- Filtres **Tous / Web / CLI / Embarqué / Design** avec compteur de projets visibles.
- **Fiches projet** : un bouton « Détails » ouvre une modale avec contexte, rôle et approche.
- **Mode sombre** : bascule clair/sombre mémorisée dans le navigateur.
- **Navigation mobile** : menu dépliant sous 860 px, lien actif et barre de progression.
- **Activité GitHub** : total de contributions, série en cours et mini-grille dans « À propos », générés chaque jour par une GitHub Action (`activity.json`).
- **SEO** : Open Graph, données `Person` en JSON-LD, `robots.txt` et `sitemap.xml`.
- Animations discrètes au défilement, désactivées avec `prefers-reduced-motion`.
- Responsive : 3 colonnes → 2 → 1.
- Aucune police, bibliothèque ou script externe.

## Structure

```
portfolio/
├── index.html          # contenu et structure
├── style.css           # design complet
├── script.js           # filtres, fiches, thème, navigation, progression
├── favicon.svg         # monogramme X/NCT
├── robots.txt
├── sitemap.xml
├── activity.json       # données GitHub générées (total, série, 91 jours)
├── .github/
│   └── workflows/contributions.yml
├── assets/
│   ├── brief-creatif.webp
│   ├── gourdes2-icon.png
│   ├── modular-grid.webp
│   ├── orgalazy.webp
│   ├── stokbalans.webp
│   └── traft.webp
└── README.md
```

## Lancer en local

```bash
cd portfolio
python3 -m http.server 8000
# http://localhost:8000
```

Ou ouvrir directement `index.html` : le site fonctionne aussi en `file://`.

## Déploiement

Le site est publié sur **https://xian005.github.io/portfolio/** via **Settings → Pages → `main` / `/ (root)`**.

Pour reproduire ou republier :

### Option A — dépôt `portfolio`

```bash
cd portfolio
git init -b main
git add .
git commit -m "Ajoute le portfolio"
gh repo create portfolio --public --source=. --remote=origin --push
```

Puis **Settings → Pages → Source : `main` / `/ (root)`**.

Le site sera servi sur `https://xian005.github.io/portfolio/`.

### Option B — dépôt utilisateur `XIAN005.github.io`

Pour servir le portfolio à la racine `https://xian005.github.io/` :

```bash
cd portfolio
git init -b main
git add .
git commit -m "Ajoute le portfolio"
gh repo create XIAN005.github.io --public --source=. --remote=origin --push
```

GitHub Pages publie automatiquement la branche `main` de ce dépôt.

## Personnaliser

| Élément | Où |
|---|---|
| Couleurs, typographies, largeur | `:root` dans `style.css` |
| Projets, textes, liens | `index.html`, section `#projets` |
| Filtres | attribut `data-tags` sur chaque `.card` |
| Fiches détaillées | blocs `.detail-source` dans `.detail-sources` |
| Captures | remplacer les fichiers dans `assets/` |
| Thèmes | variables `--paper`, `--ink`, `--accent` et bloc `[data-theme="dark"]` |
| Image de partage | `og:image` / `twitter:image` dans `index.html` |
| Activité GitHub | `.github/workflows/contributions.yml` et `activity.json` |
| Contact | section `#contact` |
| Année du footer | mise à jour automatiquement par `script.js` |

### Ajouter un projet

1. Dupliquer un `<article class="card">` dans `.grid`.
2. Renseigner `data-tags` avec une ou plusieurs valeurs : `web`, `cli`, `hardware`, `design`.
3. Remplir le titre, la description, la pile technique et les liens.
4. Ajouter une capture dans `assets/` ou réutiliser une des plaques CSS (`media--icon`, `media--plate`).
5. Ajouter un bouton `<button class="detail-btn" data-detail="NN">` dans `.links` et un bloc `<div class="detail-source" id="detail-NN">` dans `.detail-sources`.

## Notes

- Les captures proviennent des démos publiques ; elles sont à rafraîchir quand une interface change.
- Les visuels de Gourdes², MacroEdge, KROMATIME et Mood Sofa sont générés en CSS, sans image externe.
- Le site ne charge aucune ressource tierce : pas de tracking, pas de CDN, pas de cookie.

---

Code et contenu © Xian (NCT).
