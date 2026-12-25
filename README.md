# Rushabh Khope — Portfolio — Next.js

Scroll-driven studio site (Next.js 14, App Router) with a Three.js galaxy background.

    npm install
    npm run dev      # http://localhost:3000
    npm run build && npm start

- `app/markup.js` – page markup, `app/globals.css` – all styles
- `public/main.js` – Three.js galaxy + scroll engine, `public/play.js` – music button
- `public/tank.mp3` – background music (autoplays on first interaction; click the button to pause)
- `public/three.min.js` – three.js r128 (same version the engine was written for)
- `public/about.js` – About-me section (edit the ABOUT block at the top: name, text, photo)
