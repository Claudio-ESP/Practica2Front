import Link from 'next/link';

async function getCountry(code) {
  const res = await fetch(
    `https://restcountries.com/v3.1/alpha/${code}?fields=name,capital,subregion,languages,currencies,flags,population,region`,
    { next: { revalidate: 3600 } }
  );

  if (!res.ok) {
    throw new Error('País no encontrado');
  }

  return res.json();
}

function parseLanguages(langs) {
  if (!langs) return '—';
  return Object.values(langs).join(', ');
}

function parseCurrencies(currencies) {
  if (!currencies) return '—';
  return Object.values(currencies)
    .map((c) => `${c.name}${c.symbol ? ` (${c.symbol})` : ''}`)
    .join(', ');
}

export async function generateMetadata({ params }) {
  const { code } = await params;
  return {
    title: `${code} — World Countries`,
  };
}

export default async function CountryPage({ params }) {
  const { code } = await params;
  let country = null;
  let error = null;

  try {
    country = await getCountry(code);
  } catch (e) {
    error = e.message;
  }

  if (error) {
    return (
      <div className="container detail">
        <Link href="/" className="detail__back">
          ← Volver
        </Link>
        <p className="error">{error}</p>
      </div>
    );
  }

  const { name, flags, capital, subregion, population, region, languages, currencies } = country;

  const officialName = name?.official ?? '—';
  const commonName = name?.common ?? '—';
  const flagSrc = flags?.svg ?? flags?.png ?? '';
  const capitalStr = Array.isArray(capital) && capital.length > 0 ? capital.join(', ') : '—';

  return (
    <div className="container detail">
      <Link href="/" className="detail__back">
        ← Volver
      </Link>

      <div className="detail__grid">
        {/* Bandera */}
        <div>
          {flagSrc && (
            <img
              src={flagSrc}
              alt={`Bandera de ${commonName}`}
              className="detail__flag"
            />
          )}
        </div>

        {/* Info */}
        <div>
          <h1 className="detail__name">{commonName}</h1>

          <div className="detail__cols">
            <div>
              <p className="detail__item">
                <strong>Nombre oficial:</strong> {officialName}
              </p>
              <p className="detail__item">
                <strong>Capital:</strong> {capitalStr}
              </p>
              <p className="detail__item">
                <strong>Subregión:</strong> {subregion ?? '—'}
              </p>
              <p className="detail__item">
                <strong>Región:</strong> {region ?? '—'}
              </p>
            </div>
            <div>
              <p className="detail__item">
                <strong>Población:</strong> {population?.toLocaleString('es-ES') ?? '—'}
              </p>
              <p className="detail__item">
                <strong>Idiomas:</strong> {parseLanguages(languages)}
              </p>
              <p className="detail__item">
                <strong>Monedas:</strong> {parseCurrencies(currencies)}
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
