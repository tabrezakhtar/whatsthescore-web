# whatsthescore

<img src="./public/whatsthescore.png" alt="Image of tennis app" height="400px"/>

A modern, accessible tennis scorekeeper for forgetful tennis players.

## Tech stack

- React 19
- Vite
- Material UI (MUI)
- Redux
- React Router 5
- Motion
- JavaScript

The app uses a responsive dark MUI theme, frosted-glass panels, tennis scoring
terms, keyboard navigation, accessible score announcements, and a racquet favicon.
It has no Sass dependency.

## Development

Install dependencies:

```powershell
npm install
```

Start the Vite development server:

```powershell
npm run dev
```

The app opens at [http://localhost:3000](http://localhost:3000).

## Checks

Run the test suite:

```powershell
npm test -- --run
```

Run the accessibility-enabled coverage suite:

```powershell
npm run coverage
```

Create a production build:

```powershell
npm run build
```

Preview the production build:

```powershell
npm run preview
```

The production output is written to `build/`.

## Routes

- `/` — live match scoring
- `/matches` — completed match history
- `/about` — app information

Unknown routes show a friendly not-found page. Static hosting must be configured
to serve `index.html` for direct requests to client-side routes.