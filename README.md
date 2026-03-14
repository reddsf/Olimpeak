# OlimPeak

Platformă națională de resurse pentru olimpiade școlare din România.

## Tehnologii

- React 18 + TypeScript
- Vite 5
- React Router DOM v6

## Rulare locală

```bash
npm install
npm run dev
```

Deschide http://localhost:5173

## Deploy pe Vercel

1. Push pe GitHub
2. Mergi pe [vercel.com](https://vercel.com) → Import Project
3. Selectează repo-ul → Deploy
4. Gata! URL-ul va fi `olimpeak.vercel.app`

## Adăugare materiale

Editează fișierele din `src/data/`:
- `materiale-religie.ts` — materiale Religie
- `materiale-tic.ts` — materiale TIC

Fiecare material are structura:
```ts
{
  id: 'unic-id',
  olimpiada: 'tic', // id-ul olimpiadei
  clasa: 'IX',
  tip: 'subiect', // 'subiect' | 'barem' | 'material' | 'rezumat'
  an: 2024, // null pentru materiale fără an
  faza: 'Județeană', // 'Județeană' | 'Națională' | null
  titlu: 'Titlul fișierului',
  continut: `HTML string cu conținutul documentului`,
}
```

## Structura proiectului

```
src/
├── components/
│   ├── Topbar.tsx
│   ├── Footer.tsx
│   └── Modal.tsx
├── data/
│   ├── olimpiade.ts
│   ├── materiale-tic.ts
│   ├── materiale-religie.ts
│   └── index.ts
├── pages/
│   ├── HomePage.tsx
│   └── MateriePage.tsx
├── types/
│   └── index.ts
├── App.tsx
├── main.tsx
└── index.css
```
