# Portfolio 2027 — Xian (NCT)

Site portfolio statique bilingue, sans dépendance, publié sur GitHub Pages.
Anglais par défaut (`index.html`), version française sur `fr.html`.

**Creative Technologist** — finance offline-first, systèmes embarqués, interfaces minimalistes.

**[▶ Voir le site](https://xian005.github.io/portfolio/)** · **[Code source](https://github.com/XIAN005/portfolio)**

---

## Aperçu

- Deux pages statiques complètes : `index.html` en anglais (défaut) et `fr.html`
  en français. Chaque page contient le hero, onze projets filtrables, à propos et
  contact, avec un bouton `FR / EN` dans l'en-tête, des liens croisés `hreflang`
  et des métadonnées localisées (description, Open Graph, JSON-LD, `lang`).
- **Thème Dot Matrix** : papier et encre monochromes, grille de points en fond,
  typographie point-matrice locale (`DotMatrix`, générée sur la machine et
  embarquée en WOFF2), angles carrés, filets et ombres dures.
- **Jour / nuit** : palette `dotmatrix` (`#f5f5f3` / `#101010`) et
  `dotmatrix-nuit` (`#000000` / `#ffffff`), identique au thème du bureau.
  Suit le thème système par défaut, bascule mémorisée dans le navigateur.
- Grille uniforme et compacte de onze cartes : jusqu'à cinq colonnes sur grand
  écran, puis quatre, trois, deux et une selon la largeur. Chaque carte garde le
  même rythme — visuel, numéro, titre, description courte sur trois lignes,
  métadonnées en ligne séparées par des barres obliques et liens soulignés en
  pointillés. Les filtres sont des libellés discrets, sans cadres, et le libellé
  actif s'affiche en bloc inversé.
- **BèlRekòt** (Ayiti AI Hackathon 2026) ouvre la sélection : assistant vocal en
  créole haïtien pour agriculteurs, météo, 31 cultures, diagnostic photo et
  journal de jardin.
- **KinectStudio** (v2.1) : studio Linux pour Kinect — vues couleur, profondeur,
  infrarouge et nuage 3D, mesure, export `.ply`, enregistrement `.ksr`, caméra
  virtuelle, API JSON locale et onglet Labo. Le zip v2.1 est téléchargeable
  directement depuis la carte.
- Captures réelles des démos, passées en niveaux de gris, complétées par des
  visuels CSS monochromes pour les projets sans capture exploitable.
- Filtres **All / Web / CLI / Embedded / Design** (et leurs équivalents français)
  avec compteur de projets visibles localisé.
- Cartes compactes et lisibles : descriptions resserrées sur trois lignes,
  métadonnées sans pastilles, actions en liens pointillés.
- **Fiches projet** : un bouton « Details / Détails » ouvre une modale avec
  contexte, rôle et approche.
- **Navigation mobile** : menu dépliant sous 860 px, lien actif et barre de progression.
- **Activité GitHub** : total de contributions, série en cours et mini-grille
  monochrome dans « À propos », générés chaque jour par une GitHub Action (`activity.json`).
- **SEO** : Open Graph, données `Person` en JSON-LD, image de partage
  `assets/og-dotmatrix.png`, `robots.txt` et `sitemap.xml`.
- Animations discrètes (apparition au défilement), désactivées avec
  `prefers-reduced-motion`.
- Aucune police, bibliothèque ou script externe : tout est servi localement.

## Structure

```
portfolio/
├── index.html          # version anglaise (défaut)
├── fr.html             # version française
├── style.css           # thème Dot Matrix complet
├── script.js           # filtres, fiches, thème, navigation, progression
├── favicon.svg         # monogramme X en points, monochrome
├── robots.txt
├── sitemap.xml
├── activity.json       # données GitHub générées (total, série, 91 jours)
├── .github/
│   └── workflows/contributions.yml
├── assets/
│   ├── dotmatrix-regular.woff2  # police point-matrice (Regular)
│   ├── dotmatrix-bold.woff2     # police point-matrice (Bold)
│   ├── og-dotmatrix.png         # image de partage 1200×630
│   ├── belrekot-v2.webp
│   ├── kinectstudio-v2.1.zip   # KinectStudio v2.1 (sources + install.sh)
│   ├── kinectstudio.webp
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
| Palette, polices, largeur | `:root` et `[data-theme="dark"]` dans `style.css` |
| Projets, textes, liens | `index.html` (EN) et `fr.html` (FR), section `#projets` |
| Filtres | attribut `data-tags` sur chaque `.card` |
| Fiches détaillées | blocs `.detail-source` dans `.detail-sources` (une version par langue) |
| Captures | remplacer les fichiers dans `assets/` |
| Polices point-matrice | `assets/dotmatrix-*.woff2` (générées avec `~/.local/share/theme/dotmatrix-font.py`) |
| Image de partage | `assets/og-dotmatrix.png` et balises `og:image` / `twitter:image` |
| Activité GitHub | `.github/workflows/contributions.yml` et `activity.json` |
| Contact | section `#contact` |
| Année du footer | mise à jour automatiquement par `script.js` |
| Langue | `index.html` (EN, défaut) et `fr.html` (FR) ; le bouton `FR / EN` bascule de l'une à l'autre |

### Ajouter un projet

1. Dupliquer un `<article class="card">` dans `.grid`.
2. Renseigner `data-tags` avec une ou plusieurs valeurs : `web`, `cli`, `hardware`, `design`.
3. Remplir le titre, la description, la pile technique et les liens.
4. Ajouter une capture dans `assets/` ou réutiliser une des plaques CSS (`media--icon`, `media--plate`).
5. Ajouter un bouton `<button class="detail-btn" data-detail="NN">` dans `.links` et un bloc `<div class="detail-source" id="detail-NN">` dans `.detail-sources`.
6. Mettre à jour `index.html` et `fr.html` (mêmes ids, traductions et compteur).

## Notes

- Les captures proviennent des démos publiques ; elles sont à rafraîchir quand une interface change.
- Les visuels de Gourdes², MacroEdge, KROMATIME et Mood Sofa sont générés en CSS, sans image externe.
- Les images sont affichées en noir et blanc via `filter: grayscale(1)` pour garder l'unité visuelle.
- Le thème suit `prefers-color-scheme` au premier chargement ; le bouton `Night / Day` (`Nuit / Jour`) mémorise ensuite le choix, commun aux deux langues.
- Les boutons de filtre, le compteur et le libellé du thème s'adaptent à la langue de la page (`<html lang>`), sans rechargement.
- Le site ne charge aucune ressource tierce : pas de tracking, pas de CDN, pas de cookie.
- La plupart des projets ont été réalisés avec l'aide de l'IA ; c'est indiqué dans
  la section « À propos » et dans la fiche KinectStudio.

---

Code et contenu © Xian (NCT).
