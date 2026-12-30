# Site CV / Portfolio — Architecte Minimal

Site CV interactif construit avec **React 19**, **Vite**, **Tailwind CSS 3.4** et **GSAP 3**.

## Structure du projet

```text
CV.creating.Pro/
├── dist/              ← Version prête à publier sur le Web (générée par npm run build)
├── public/
│   └── cv.pdf         ← Remplace ce fichier par ton vrai CV au format PDF
├── src/
│   ├── App.jsx        ← Contenu du profil (objet PROFILE en haut) + sections & animations
│   ├── index.css      ← Styles globaux, bruit SVG et micro-interactions
│   └── main.jsx       ← Point d'entrée React
├── index.html         ← Titre de la page et polices Google Fonts
├── LANCER_SITE.bat    ← Double-clic sous Windows pour ouvrir le site en local
└── package.json       ← Dépendances et scripts
```

## 1. Ouvrir le site en local

- **Option simple :** double-clique sur `LANCER_SITE.bat` → le navigateur s'ouvre automatiquement sur `http://localhost:5173`.
- **Option terminal (PowerShell) :**
  ```powershell
  $env:PATH = "C:\Program Files\nodejs;$env:PATH"
  npm.cmd run dev
  ```

## 2. Personnaliser ton profil

1. Ouvre `src/App.jsx` et modifie l'objet `PROFILE` (nom, titre, photo `avatarUrl`, statistiques, bio, 3 expériences, 5 compétences, formation, contacts).
2. Remplace `public/cv.pdf` par ton vrai CV PDF.
3. Si tu modifies le site, régénère la version Web avec :
   ```powershell
   npm.cmd run build
   ```

## 3. Mettre le site en ligne sur le Web (gratuit)

- **Netlify Drop (le plus rapide) :** va sur https://app.netlify.com/drop et glisse-dépose le dossier **`dist/`**. Tu obtiens immédiatement une URL publique en `https://`.
- **Vercel :** importe ce dossier ou connecte ton dépôt GitHub (`Build Command: npm run build`, `Output Directory: dist`).
- **GitHub Pages :** pousse le projet sur GitHub et déploie le contenu de `dist/`.

