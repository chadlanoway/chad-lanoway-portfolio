# Portfolio redesign
Open index.html or serve this folder with `python -m http.server 8000`. No build step. All assets use relative paths for GitHub Pages.

The hero uses exactly three image files in `assets/hero/`: `mountains.webp`, `clouds.webp` (transparent mist), and `foreground.webp`. Each has a separate scroll speed in `lib/portfolio.js`. Clouds also drift continuously using the `cloud-drift` CSS animation; reduced-motion preferences disable the movement. The foreground starts at the bottom edge, rather than below it. The separate contour overlay was removed from the hero. Existing project cards retain their decorative contour artwork in `assets/project-contours.svg`; original secondary pages and resume are preserved.
