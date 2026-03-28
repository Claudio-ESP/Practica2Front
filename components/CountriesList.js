'use client';

import { useState } from 'react';
import Link from 'next/link';

const REGIONS = ['Africa', 'Americas', 'Asia', 'Europe', 'Oceania'];

export default function CountriesList({ countries }) {
  const [search, setSearch] = useState('');
  const [region, setRegion] = useState('');

  const filtered = countries.filter((country) => {
    const matchesSearch = country.name.toLowerCase().includes(search.toLowerCase());
    const matchesRegion = region === '' || country.region === region;
    return matchesSearch && matchesRegion;
  });

  return (
    <>
      {/* Barra de búsqueda y filtro */}
      <div className="controls">
        <input
          className="search__input"
          type="text"
          placeholder="Buscar un país..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          className="filter__select"
          value={region}
          onChange={(e) => setRegion(e.target.value)}
        >
          <option value="">Todas las regiones</option>
          {REGIONS.map((r) => (
            <option key={r} value={r}>{r}</option>
          ))}
        </select>
      </div>

      {/* Lista de países */}
      {filtered.length === 0 ? (
        <p className="empty">No se encontraron países.</p>
      ) : (
        <div className="grid">
          {filtered.map((country) => (
            <Link key={country.code} href={`/country/${country.code}`} className="card">
              <img
                src={country.flag}
                alt={`Bandera de ${country.name}`}
                className="card__flag"
              />
              <div className="card__body">
                <h2 className="card__name">{country.name}</h2>
                <p className="card__info">
                  <span>Población: </span>{country.population.toLocaleString('es-ES')}
                </p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </>
  );
}
