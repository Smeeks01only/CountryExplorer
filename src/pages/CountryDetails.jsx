import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import api from '../services/api';
import {
  FaArrowLeft, FaHeart, FaRegHeart,
  FaUserFriends, FaGlobeAmericas, FaLandmark,
  FaLanguage, FaCoins, FaHashtag, FaMapMarkerAlt
} from 'react-icons/fa';
import { useFavourites } from '../context/FavouritesContext';

function DetailRow({ icon, label, value }) {
  if (!value) return null;
  return (
    <div className="flex items-start gap-3 py-3 border-b border-border-light dark:border-border-dark last:border-0">
      <div className="w-8 h-8 rounded-lg bg-gray-100 dark:bg-input-dark flex items-center justify-center shrink-0 mt-0.5">
        <span className="text-blue-500 dark:text-blue-400 text-sm">{icon}</span>
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-xs text-gray-500 dark:text-gray-400 font-medium uppercase tracking-wide mb-0.5">{label}</p>
        <p className="text-gray-900 dark:text-white font-semibold text-sm leading-snug">{value}</p>
      </div>
    </div>
  );
}

function CountryDetails() {
  const { name } = useParams();
  const navigate = useNavigate();
  const [country, setCountry] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { isFavourite, toggleFavourite } = useFavourites();

  useEffect(() => {
    const fetchCountryDetails = async () => {
      try {
        setLoading(true);
        const response = await api.get(`/countries/v5/names.common/${name}`);
        // v5 wraps results: response.data.data.objects
        const objects = response.data?.data?.objects || response.data?.objects;
        if (Array.isArray(objects) && objects.length > 0) {
          setCountry(objects[0]);
        }
      } catch (err) {
        setError('Failed to fetch country details.');
      } finally {
        setLoading(false);
      }
    };

    fetchCountryDetails();
  }, [name]);

  if (loading) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <div className="container mx-auto px-4 md:px-8 pt-12">
          {/* Back button skeleton */}
          <div className="h-10 w-24 rounded-xl shimmer-light dark:shimmer mb-10" />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div className="aspect-[16/10] rounded-2xl shimmer-light dark:shimmer" />
            <div className="space-y-4">
              <div className="h-10 w-2/3 rounded-xl shimmer-light dark:shimmer" />
              <div className="h-4 w-full rounded shimmer-light dark:shimmer" />
              <div className="h-4 w-4/5 rounded shimmer-light dark:shimmer" />
              <div className="h-4 w-full rounded shimmer-light dark:shimmer" />
              <div className="h-4 w-3/4 rounded shimmer-light dark:shimmer" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !country) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <div className="container mx-auto px-4 mt-24 flex flex-col items-center text-center">
          <div className="text-6xl mb-4">🌐</div>
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">Country not found</h2>
          <p className="text-gray-500 dark:text-gray-400 mb-8">{error || 'We couldn\'t find details for this country.'}</p>
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition-colors"
          >
            <FaArrowLeft /> Go Back
          </button>
        </div>
      </div>
    );
  }

  const countryName = country.names?.common || country.name?.common;
  const isFav = isFavourite(countryName);
  const flagSrc = country.flag?.url_svg || country.flag?.url_png || country.flags?.svg || country.flags?.png;

  // v5 field mappings
  const nativeNameObj = country.names?.native || country.name?.nativeName;
  const nativeName = nativeNameObj
    ? Object.values(nativeNameObj)[0]?.common
    : null;

  // capitals is an array of objects with a .name property
  const capitalName = Array.isArray(country.capitals)
    ? country.capitals.find(c => c.attributes?.primary)?.name || country.capitals[0]?.name
    : country.capital?.[0] || null;

  // tlds (v5) or tld (v3)
  const tld = country.tlds?.[0] || country.tld?.[0] || null;

  const currencies = country.currencies
    ? Object.values(country.currencies).map(c => `${c.name}${c.symbol ? ` (${c.symbol})` : ''}`).join(', ')
    : null;

  const languages = country.languages
    ? (Array.isArray(country.languages) ? country.languages : Object.values(country.languages))
        .map(lang => typeof lang === 'object' ? lang.name : lang)
        .filter(Boolean)
        .join(', ')
    : null;

  return (
    <div className="min-h-screen pb-16">
      <Navbar />

      <main className="container mx-auto px-4 md:px-8 pt-10">

        {/* Top action bar */}
        <div className="flex justify-between items-center mb-10">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white dark:bg-card-dark border border-border-light dark:border-border-dark text-gray-700 dark:text-gray-300 hover:border-blue-400 hover:text-blue-600 dark:hover:text-blue-400 transition-all text-sm font-medium shadow-sm"
          >
            <FaArrowLeft className="text-xs" /> Back
          </button>

          <button
            onClick={() => toggleFavourite(country)}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl border transition-all text-sm font-medium shadow-sm ${
              isFav
                ? 'bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800 text-red-600 dark:text-red-400'
                : 'bg-white dark:bg-card-dark border-border-light dark:border-border-dark text-gray-700 dark:text-gray-300 hover:border-red-300 hover:text-red-500'
            }`}
          >
            {isFav ? <FaHeart className="text-red-500" /> : <FaRegHeart />}
            <span className="hidden sm:inline">{isFav ? 'Remove from Favourites' : 'Add to Favourites'}</span>
          </button>
        </div>

        {/* Main content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">

          {/* Flag */}
          <div className="rounded-2xl overflow-hidden shadow-xl border border-border-light dark:border-border-dark">
            {flagSrc ? (
              <img
                src={flagSrc}
                alt={`${countryName} flag`}
                className="w-full h-auto object-cover"
              />
            ) : (
              <div className="aspect-[16/10] bg-gray-100 dark:bg-input-dark flex items-center justify-center text-6xl">🏳️</div>
            )}
          </div>

          {/* Details */}
          <div>
            <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white mb-2 tracking-tight">
              {countryName}
            </h1>
            {nativeName && nativeName !== countryName && (
              <p className="text-gray-500 dark:text-gray-400 text-lg mb-8">{nativeName}</p>
            )}

            {/* Info cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {/* Left info card */}
              <div className="bg-white dark:bg-card-dark rounded-2xl border border-border-light dark:border-border-dark p-4 shadow-sm">
                <DetailRow icon={<FaUserFriends />}   label="Population"  value={country.population?.toLocaleString()} />
                <DetailRow icon={<FaGlobeAmericas />}  label="Region"      value={country.region} />
                <DetailRow icon={<FaMapMarkerAlt />}   label="Sub Region"  value={country.subregion} />
                <DetailRow icon={<FaLandmark />}       label="Capital"     value={capitalName} />
              </div>
              {/* Right info card */}
              <div className="bg-white dark:bg-card-dark rounded-2xl border border-border-light dark:border-border-dark p-4 shadow-sm">
                <DetailRow icon={<FaHashtag />}    label="Top Level Domain" value={tld} />
                <DetailRow icon={<FaCoins />}      label="Currencies"       value={currencies} />
                <DetailRow icon={<FaLanguage />}   label="Languages"        value={languages} />
              </div>
            </div>

            {/* Border countries */}
            {country.borders && country.borders.length > 0 && (
              <div>
                <p className="text-sm font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400 mb-3">
                  Border Countries
                </p>
                <div className="flex flex-wrap gap-2">
                  {country.borders.map(border => (
                    <span
                      key={border}
                      className="px-3 py-1.5 bg-white dark:bg-card-dark border border-border-light dark:border-border-dark rounded-lg text-xs font-medium text-gray-700 dark:text-gray-300 shadow-sm"
                    >
                      {border}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

export default CountryDetails;