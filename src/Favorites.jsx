import React from 'react'
import { Link } from 'react-router-dom'
import ServiceCard from './ServiceCard'

export default function Favorites({ services, favoriteIds, onToggleFavorite }) {
  const saved = services.filter(item => favoriteIds.includes(item.id))

  if (!saved.length) {
    return <>
      <h1>Servicii favorite</h1>
      <p>Nu ai adăugat încă niciun serviciu la favorite.</p>
      <Link to="/">Înapoi la catalog</Link>
    </>
  }

  return <>
    <h1>Servicii favorite ({saved.length})</h1>
    <div className="grid">
      {saved.map(item => (
        <ServiceCard key={item.id} service={item}>
          <button type="button" onClick={() => onToggleFavorite(item.id)}>
            Elimină din favorite
          </button>
        </ServiceCard>
      ))}
    </div>
  </>
}
