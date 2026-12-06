# Identité visuelle : logo « da_ »

Un « da » en minuscules gras suivi d'un curseur de terminal corail. Les lettres sont en Bricolage Grotesque 800
(licence OFL), converties en tracés : le logo ne dépend d'aucune police.

## Fichiers

| Fichier | Usage |
|---|---|
| `public/logo.svg` | Logo sur fond clair (lettres encre, curseur corail) |
| `public/logo-dark.svg` | Logo sur fond sombre (lettres claires, curseur corail) |
| `app/components/AppLogo.vue` | Logo du site : lettres en `currentColor`, curseur sur le jeton `--c-surface`, donc il suit le thème |
| `public/favicon.svg`, `favicon.ico` | Icône d'onglet : logo clair sur carré encre aux coins arrondis |
| `public/apple-touch-icon.png` | Icône d'écran d'accueil (180 px, plein cadre) |
| `public/images/avatar.png` | Avatar 512 px pour GitHub, LinkedIn, ResearchGate : plein cadre, centré pour le recadrage rond |
| `public/og.png` | Image de partage 1200 × 630 |

## Couleurs

- Lettres : encre `#1A1535` sur fond clair, `#EEEBF8` sur fond sombre.
- Curseur : corail `#FF5C38` (clair) ou `#FF6A45` (sombre). Le curseur est toujours corail.

## Règles

- **Zone de protection** : au moins la largeur du curseur autour du logo.
- **Taille minimale** : 20 px de haut pour le logo seul ; en dessous, utiliser le favicon (carré encre).
- **À éviter** : changer la couleur du curseur, ajouter une ombre ou un dégradé, étirer, remplacer les lettres par du texte.

## Accessibilité

Dans l'en-tête, le curseur clignote quatre fois au chargement (4,4 s, sous la limite de 5 s du critère WCAG 2.2.2 sur
les contenus clignotants), puis reste fixe. Il ne clignote pas si le visiteur a demandé de réduire les animations.
Le logo est décoratif (`aria-hidden`) : le lien d'accueil porte le nom accessible « David Annebicque, accueil ».

## Régénérer les fichiers

Les tracés viennent de `@fontsource-variable/bricolage-grotesque` (axes `wght` = 800, `wdth` = 100), extraits avec
`fontTools`. Espacement : −0,05 em entre les lettres ; curseur de 0,34 em × 0,11 em posé sur la ligne de base,
à 0,05 em de la dernière lettre.
