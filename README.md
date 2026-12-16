# GlassLab

48 interactive controls · 30 glass materials · 15 backgrounds · one offline HTML file.

[Download the gallery](https://github.com/Vaucanson-Maillardet/glasslab/releases/latest/download/GlassLab-Liquid.html) · [Download the skill](https://github.com/Vaucanson-Maillardet/glasslab/releases/latest/download/glasslab.zip) · [Skill instructions](skills/glasslab/SKILL.md)

![GlassLab with a refractive button, navigation bar, audio player and weather card](preview.png)

## Ouvrir la galerie

Téléchargez **GlassLab-Liquid.html** et ouvrez-le dans votre navigateur. Vous pouvez aussi ouvrir `index.html` dans une copie du dépôt. La galerie fonctionne hors ligne. Les exemples sont en français.

- Cliquez sur une commande pour l’essayer. Cliquez sur son titre pour la déplacer, régler sa matière et exporter son HTML ou copier son CSS.
- Changez d’onglet pour faire traverser le lac au voilier, touchez l’étoile pour relier les points de la constellation ou basculez l’interrupteur pour voir le soleil se lever. Ces scènes accompagnent les fonds par défaut.
- Cliquez sur l’horloge pour afficher les secondes. Maintenez l’empreinte pour voir le tracé progresser. Sur le billet, le vol change les détails affichés. Le menu déployable se ferme aussi avec Échap.
- Dans **Mot de passe**, cliquez sur l’œil. Dans **Bouton favori**, cliquez sur l’étoile pour tester le remplissage animé. Les cœurs enregistrent la combinaison dans les favoris de la galerie.
- L’icône de haut-parleur à côté de **Verre clair** coupe le son des favoris. Le réglage est mémorisé localement et reste indépendant du lecteur audio. Les transitions respectent la préférence de réduction des animations.
- Dans **Fonds**, choisissez **Mire** puis faites varier la réfraction. Comparez les matières dans l’onglet **Effets**.
- La carte bancaire, le plan, les formulaires et les messages utilisent des données fictives. Le lecteur synthétise ses sons localement. Les favoris et les fonds importés restent dans le stockage du navigateur. Un export HTML contient le fond choisi.

## Install the agent skill

With Node.js and the skills CLI, run

```sh
npx skills add Vaucanson-Maillardet/glasslab --skill glasslab
```

For manual installation, extract the skill archive and put the `glasslab` directory into `~/.codex/skills/` for Codex or `~/.claude/skills/` for Claude Code. The file `SKILL.md` should be directly inside the `glasslab` directory. Start a new session and try

> Use $glasslab to create a responsive Liquid Glass navigation bar on a sunset background. Export a standalone HTML file and check it on mobile.

## Build locally

Use Node.js 18+ from the repository root. No npm dependencies are required for the generator. Choose a new output filename.

```sh
node skills/glasslab/scripts/build.mjs list
node skills/glasslab/scripts/build.mjs gallery my-gallery.html
node skills/glasslab/scripts/build.mjs component my-card.html bank
node skills/glasslab/scripts/build.mjs component my-map.html pin smoke 10 66
```

The final three arguments select the material, background index and transparency percentage. Omit them to use the item's default appearance.

## Rendering

HTML and SVG keep text and icons sharp. A WebGL 2 shader bends the stage image and tracks pointer pressure and position. CSS provides a simpler fallback. The renderer samples a known background and cannot read arbitrary DOM content behind the page. The gallery uses precomputed resting lenses for the default grid, then renders interactive changes on demand.

The source is in [skills/glasslab/assets](skills/glasslab/assets). The generated gallery is `index.html`. The original background drawings are in [tools](tools). After editing a default material or control geometry, refresh the corresponding resting lenses. The HTML export includes the interactive renderer. The CSS copy provides surface styling.

## Motion checks

Interaction sequences live in [motion.js](skills/glasslab/assets/motion.js) alongside the state handlers in [components.js](skills/glasslab/assets/components.js). The offline builder includes them in both gallery and standalone exports. Continuous indicators stop animating when their card leaves the viewport.

For the optional browser smoke test, install Chrome and run `npm install --no-save playwright-core` followed by `node tools/check-motion.cjs`. It exercises one interaction per component, checks browser errors, and repeats with reduced motion enabled. It does not grade visual quality or frame rate.

## Credits and license

[MIT](LICENSE) for GlassLab. Inter and Lucide retain their [respective licenses](skills/glasslab/assets/credits.txt). The gallery’s **Sources** tab lists the design and optical references. This is an independent web experiment.
