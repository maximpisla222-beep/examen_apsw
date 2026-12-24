import React, { useEffect, useState } from 'react'
import { Link, NavLink, Routes, Route } from 'react-router-dom'
import { Landmark } from 'lucide-react'
import { services } from './services'
import Catalog from './Catalog'
import Details from './Details'
import Favorites from './Favorites'

const STORAGE_KEY = 'civic_favorites'

function loadFavorites() {
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
    return Array.isArray(raw) ? [...new Set(raw)] : []
  } catch {
    return []
  }
}

function Guide() {
  return <>
    <h1>Ghid de utilizare</h1>
    <ol>
      <li>Caută un serviciu după titlu sau alege o categorie.</li>
      <li>Deschide fișa serviciului pentru a verifica taxa, termenul și actele necesare.</li>
      <li>Revino la catalog pentru a consulta alt serviciu.</li>
    </ol>
    <Link to="/">Vezi serviciile</Link>
  </>
}

export default function App() {
  const [favoriteIds, setFavoriteIds] = useState(loadFavorites)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(favoriteIds))
  }, [favoriteIds])

  function toggleFavorite(id) {
    setFavoriteIds(prev =>
      prev.includes(id) ? prev.filter(item => item !== id) : [...new Set([...prev, id])]
    )
  }

  return <>
    <header>
      <div className="wrap bar">
        <Link className="brand" to="/"><Landmark size={32}/>Civic</Link>
        <nav>
          <NavLink to="/" end>Servicii</NavLink>
          <NavLink to="/favorite">Favorite ({favoriteIds.length})</NavLink>
          <NavLink to="/ghid">Ghid</NavLink>
        </nav>
      </div>
    </header>
    <main className="wrap">
      <Routes>
        <Route
          path="/"
          element={<Catalog favoriteIds={favoriteIds} onToggleFavorite={toggleFavorite} />}
        />
        <Route
          path="/favorite"
          element={
            <Favorites
              services={services}
              favoriteIds={favoriteIds}
              onToggleFavorite={toggleFavorite}
            />
          }
        />
        <Route path="/ghid" element={<Guide />} />
        <Route path="/servicii/:id" element={<Details />} />
        <Route path="*" element={<><h1>Pagină inexistentă</h1><Link to="/">Înapoi la servicii</Link></>} />
      </Routes>
    </main>
    <footer className="wrap">Civic • Portal guvernamental fictiv pentru exerciții didactice. Toate datele sunt simulate.</footer>
  </>
}
