# Nandjo Gloria Bilingual — site web

Site de l'école maternelle et primaire bilingue **Nandjo Gloria Bilingual** (Mbanga Bakoko).
Slogan : *Gloria la solution*. Devise : *Discipline · Rigueur · Réussite*.

- React + Vite, plusieurs pages (React Router)
- Français / anglais (langue du navigateur par défaut, bouton FR / EN)
- Formulaires de contact et de préinscription envoyés sur WhatsApp

## Lancer en local

```bash
npm install
npm run dev
```

## Construire pour la mise en ligne

```bash
npm run build
```

Le site prêt à publier est dans `dist/`. Les fichiers `vercel.json` et `public/_redirects`
font fonctionner les adresses des pages (`/maternelle`, `/contact`…) sur Vercel et Netlify.

## Modifier les textes

Tous les textes, dans les deux langues, sont dans `src/content.js`.
Les numéros de téléphone et WhatsApp sont dans `src/data.js`.
