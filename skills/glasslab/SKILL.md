---
name: glasslab
description: Build or refine interactive Liquid Glass and glassmorphism web components with responsive HTML, CSS and WebGL refraction. Use for glass controls, optical effects, browser previews, and the offline GlassLab gallery.
---

# GlassLab

Work in the user's language. For standalone work, deliver real HTML that can open offline. For an existing app, inspect the app first and preserve its design tokens, actions, routing and semantics.

## Generate a preview

Resolve `scripts/build.mjs` relative to this skill. Run it with Node.js 18 or newer. No packages or server are needed. Output paths are relative to the current working directory. Pick a fresh filename, since the generator refuses to overwrite a file.

```sh
node scripts/build.mjs list
node scripts/build.mjs gallery gallery.html
node scripts/build.mjs component example.html bank
node scripts/build.mjs component dock.html nav liquid 1 82
node scripts/build.mjs component map.html pin smoke 10 66
```

The component arguments are the output file, item ID, optional material ID, optional zero-based scene, and optional transparency from 0 to 100. Higher values reveal more background. Leave out parameters to use the curated defaults. The default UI copy is French. Localize the requested output including accessible names and state changes.

## Adapt the component

- Use `assets/catalog.json` to choose a starting design. Each effect row contains ID, title, group, blur, opacity, refraction, shine, tint, saturation and description. Opacity is 100 minus transparency.
- For custom work, copy only the needed code into the user's project. The installed skill should stay reusable. `assets/components.js` contains markup and actions. `assets/components.css` contains styling. The optical engine is in `assets/runtime.js` and `assets/prism.frag`. The generated file already links these parts inline. Keep the included font and icon notices with redistributed code.
- The lens samples the same image as its stage. Match its cover crop and coordinates. For unknown or live DOM content use CSS backdrop blur and a contrasting edge, or render the relevant content into an explicit texture. Do not claim arbitrary DOM refraction.
- Keep typography and focus rings outside the refracted pixels. Animate the highlights and lens response while keeping hit areas stationary. Synchronize tint changes with text contrast. Respect reduced motion. For a long grid, reuse idle surfaces and cached resting lenses. If changing a preset, invalidate its cached appearance or rebuild it.
- Treat example card numbers, sign-in fields, message actions and device controls as simulations. Replace demo handlers with the app's own actions when integrating a feature. Avoid gathering credentials or sending data in prototypes.

## Verify the result

Check the requested control at mobile and desktop widths. Test keyboard operation, hover, press, long labels and both extremes of transparency. Try scene 9 to inspect line bending, then return to the requested scene. Check offline loading, fallback without WebGL 2 and browser errors. For performance requests measure first scroll separately from warm scrolling and check a drag across the contrast threshold. Report the resulting file or project change and the limits of what was tested.
