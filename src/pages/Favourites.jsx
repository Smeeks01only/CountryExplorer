import Navbar from '../components/Navbar';
import CountryCard from '../components/CountryCard';
import { useFavourites } from '../context/FavouritesContext';
import { Link } from 'react-router-dom';
import { FaHeart, FaGlobeAmericas } from 'react-icons/fa';

function Favourites() {
  const { favourites } = useFavourites();

  return (
    <div className="min-h-screen pb-16">
      <Navbar />

      <main className="container mx-auto px-4 md:px-8 pt-10">

        {/* Header */}
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-3">
            <div className="bg-red-50 dark:bg-red-900/20 p-2 rounded-xl">
              <FaHeart className="text-red-500 text-lg" />
            </div>
            <span className="text-red-500 dark:text-red-400 font-semibold text-sm tracking-wide uppercase">Saved</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight">
            Your Favourites
          </h1>
          {favourites.length > 0 && (
            <p className="text-gray-500 dark:text-gray-400 mt-2">
              {favourites.length} {favourites.length === 1 ? 'country' : 'countries'} saved
            </p>
          )}
        </div>

        {favourites.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-28 text-center">
            <div className="w-20 h-20 rounded-full bg-red-50 dark:bg-red-900/20 flex items-center justify-center mb-6 float-animation">
              <FaGlobeAmericas className="text-red-300 dark:text-red-500 text-3xl" />
            </div>
            <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-2">No favourites yet</h2>
            <p className="text-gray-500 dark:text-gray-400 max-w-sm mb-8">
              Start exploring and click the heart icon on any country card to save it here.
            </p>
            <Link
              to="/"
              className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-colors shadow-md hover:shadow-blue-500/30"
            >
              <FaGlobeAmericas /> Explore Countries
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {favourites.map((country) => {
              const countryName = country.names?.common || country.name?.common;
              return <CountryCard key={countryName} country={country} />;
            })}
          </div>
        )}
      </main>
    </div>
  );
}

export default Favourites;