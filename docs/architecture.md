# MATHVERSE Architecture

## Architectural style
Modular frontend using native JavaScript ES Modules. The application shell owns global navigation and layout. Feature modules own domain-specific rendering and behavior. Services abstract persistence and future remote APIs.

## Layers
1. Presentation: `index.html`, `assets/css`, feature module views.
2. Application/core: router, state, event bus, configuration.
3. Domain modules: dashboard, curriculum, learning, practice, exam, tutor, progress, calculator, profile.
4. Services: storage, curriculum, progress (future), API adapters (future).
5. Data: JSON curriculum, lessons, questions, formulas.

## Runtime flow
`index.html` → `src/app.js` → initialize shell → restore preferences → router resolves hash → render feature module.

## Future evolution
Keep module contracts stable while replacing LocalStorage adapters with Supabase-backed services. AI requests must go through a server-side endpoint; never expose API keys in browser code.
