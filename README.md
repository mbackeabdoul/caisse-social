# Caisse Sociale — Groupement « Femmes Espoir »

Application web de gestion de caisse sociale conçue pour le groupement de femmes **« Femmes Espoir »** : suivi des cotisations, calcul des soldes, gestion des rôles, contrôle anti-doublon et journal d'audit.

## Fonctionnalités

- **Gestion des cotisations & soldes** : enregistrement des contributions et calcul transparent des soldes.
- **Gestion des rôles** : séparation des permissions selon les responsabilités au sein du groupement.
- **Fiabilité & traçabilité** : mécanismes anti-doublon et journal d'audit des opérations.
- **Tests automatisés back-end** : suite de tests intégrée avec le runner natif Node (`node --test`).

## Architecture du dépôt

```text
caisse-social/
├── backend/        # API Express (Node.js ESM, tests dans backend/test)
└── frontend/       # Interface React 18 + Vite 6
```

## Stack technique

- **Back-end** : Node.js (ESM), Express 4, CORS, `node:test`
- **Front-end** : React 18, Vite 6

## Installation locale

### Back-end

```bash
cd backend
npm install
npm run dev
```

### Front-end

```bash
cd frontend
npm install
npm run dev
```

### Tests

```bash
cd backend
npm test
```

## Auteur

**Abdoul Khoudoss Mbacké** — [Portfolio](https://abdoulkhoudoss.netlify.app) · [LinkedIn](https://www.linkedin.com/in/abdou-khoudoss-mbacke-bb7746185/)
