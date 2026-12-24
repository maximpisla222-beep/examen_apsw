# Raport examen — Portal Civic

## Erori identificate și corectate
1. Ruta greșită în meniul de navigare (`src/App.jsx`) — schimbat `/ajutor` în `/ghid` (commit `c79c932`).
2. Resetare incompletă a filtrelor (`src/Catalog.jsx`) — adăugat `setCategory('')` în `reset()` (commit `f2c2b2c`).
3. Afișare taxă 0 în fișa serviciului (`src/Details.jsx`) — afișează `Gratuit` pentru `fee === 0` (commit `4e04eb8`).

## Funcționalitate nouă: Favorite
- Componentă `src/Favorites.jsx`, toggle în `src/ServiceCard.jsx`, contor `Favorite (n)` și ruta `/favorite` în `src/App.jsx`, persistate în `localStorage` (`civic_favorites`) (commit `67ef626`).
