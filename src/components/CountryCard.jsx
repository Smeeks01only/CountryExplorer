import { Link } from 'react-router-dom';
import { useFavourites } from '../context/FavouritesContext';
import { FaHeart, FaRegHeart, FaUserFriends, FaGlobeAmericas, FaLandmark } from 'react-icons/fa';

function CountryCard({ country }) {
  const { name, names, flags, population, region, capital } = country;
  const { isFavourite, toggleFavourite } = useFavourites();
  const countryName = names?.common || name?.common;
  const isFav = isFavourite(countryName);
  const flagSrc = country.flag?.url_svg || country.flag?.url_png || flags?.svg || flags?.png;

  // v5 uses `capitals` (array of objects with .name), v3 used `capital` (array of strings)
  const capitalName = Array.isArray(country.capitals)
    ? (country.capitals.find(c => c.attributes?.primary)?.name || country.capitals[0]?.name)
    : (capital?.[0] ?? null);

  const handleFavouriteClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleFavourite(country);
  };

  return (
    <Link to={`/country/${encodeURIComponent(countryName)}`} className="group block h-full">
      <div className="bg-white dark:bg-card-dark rounded-2xl shadow-sm hover:shadow-xl hover:shadow-black/10 dark:hover:shadow-black/40 overflow-hidden transition-all duration-300 h-full flex flex-col border border-border-light dark:border-border-dark group-hover:-translate-y-1.5">

        {/* Flag */}
        <div className="relative aspect-[16/9] overflow-hidden bg-gray-100 dark:bg-input-dark">
          {flagSrc ? (
            <img
              src={flagSrc}
              alt={`${countryName} flag`}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              loading="lazy"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-4xl">🏳️</div>
          )}
          {/* Gradient overlay at bottom of flag */}
          <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/30 to-transparent pointer-events-none" />

          {/* Favourite button */}
          <button
            onClick={handleFavouriteClick}
            className={`absolute top-3 right-3 w-8 h-8 flex items-center justify-center rounded-full backdrop-blur-md transition-all duration-200 ${
              isFav
                ? 'bg-red-500 shadow-lg shadow-red-500/30'
                : 'bg-white/60 dark:bg-black/40 hover:bg-white/90 dark:hover:bg-black/60'
            }`}
            aria-label="Toggle favourite"
          >
            {isFav
              ? <FaHeart className="text-white text-xs" />
              : <FaRegHeart className="text-gray-700 dark:text-gray-200 text-xs" />}
          </button>
        </div>

        {/* Card body */}
        <div className="p-5 flex-grow flex flex-col gap-4">
          <h2
            className="text-base font-bold text-gray-900 dark:text-white line-clamp-1"
            title={countryName}
          >
            {countryName}
          </h2>

          <div className="space-y-2.5 text-sm mt-auto">
            <div className="flex justify-between items-center">
              <span className="flex items-center gap-2 text-gray-500 dark:text-gray-400">
                <FaUserFriends className="text-blue-500 shrink-0" />
                <span>Population</span>
              </span>
              <span className="text-gray-800 dark:text-gray-200 font-medium tabular-nums">
                {population?.toLocaleString() ?? '—'}
              </span>
            </div>

            <div className="flex justify-between items-center">
              <span className="flex items-center gap-2 text-gray-500 dark:text-gray-400">
                <FaGlobeAmericas className="text-emerald-500 shrink-0" />
                <span>Region</span>
              </span>
              <span className="text-gray-800 dark:text-gray-200 font-medium">
                {region ?? '—'}
              </span>
            </div>

            <div className="flex justify-between items-center">
              <span className="flex items-center gap-2 text-gray-500 dark:text-gray-400">
                <FaLandmark className="text-violet-500 shrink-0" />
                <span>Capital</span>
              </span>
              <span className="text-gray-800 dark:text-gray-200 font-medium line-clamp-1 max-w-[55%] text-right">
                {capitalName ?? 'N/A'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}

export default CountryCard;