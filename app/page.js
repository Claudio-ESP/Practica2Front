import CountriesList from '@/components/CountriesList';

async function getCountries() {
  const res = await fetch(
    'https://restcountries.com/v3.1/all?fields=name,population,region,flags,cca3',
    { next: { revalidate: 3600 } }
  );

  if (!res.ok) {
    throw new Error('No se pudieron cargar los países');
  }

  const data = await res.json();

  // Normalizar y ordenar alfabéticamente
  return data
    .map((c) => ({
      name: c.name?.common ?? 'Sin nombre',
      code: c.cca3 ?? '',
      population: c.population ?? 0,
      region: c.region ?? 'Sin región',
      flag: c.flags?.svg ?? c.flags?.png ?? '',
    }))
    .sort((a, b) => a.name.localeCompare(b.name));
}

export default async function HomePage() {
  let countries = [];
  let error = null;

  try {
    countries = await getCountries();
  } catch (e) {
    error = e.message;
  }

  if (error) {
    return (
      <div className="container">
        <p className="error">{error}</p>
      </div>
    );
  }

  return (
    <div className="container">
      <CountriesList countries={countries} />
    </div>
  );
}
