import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import SearchBar from "../components/SearchBar";
import RegionFilter from "../components/RegionFilter";
import CountryCard from "../components/CountryCard";
import SkeletonCard from "../components/SkeletonCard";
import api from "../services/api";
import { FaGlobeAmericas } from "react-icons/fa";

function Home() {
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [region, setRegion] = useState("");

  useEffect(() => {
    const fetchCountries = async () => {
      try {
        setLoading(true);
        let allCountries = [];
        let offset = 0;
        const limit = 100;
        let hasMore = true;

        while (hasMore) {
          const response = await api.get('/countries/v5', {
            params: { limit, offset }
          });

          let countriesArray = [];
          if (response.data?.objects) {
            countriesArray = response.data.objects;
          } else if (response.data?.data?.objects) {
            countriesArray = response.data.data.objects;
          } else if (Array.isArray(response.data?.data)) {
            countriesArray = response.data.data;
          } else if (Array.isArray(response.data)) {
            countriesArray = response.data;
          }

          if (countriesArray && countriesArray.length > 0) {
            allCountries = [...allCountries, ...countriesArray];
            if (countriesArray.length < limit) {
              hasMore = false;
            } else {
              offset += limit;
            }
          } else {
            hasMore = false;
          }
        }

        setCountries(allCountries);
      } catch (err) {
        setError("Failed to fetch countries. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchCountries();
  }, []);

  const filteredCountries = Array.isArray(countries) ? countries.filter((country) => {
    const countryName = country.names?.common || country.name?.common || "";
    const matchesSearch = countryName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRegion = region === "" || country.region === region;
    return matchesSearch && matchesRegion;
  }) : [];

  return (
    <div className="min-h-screen pb-16">
      {/* Decorative map background — dark mode only */}
      <img
        src="/world_map.png"
        alt=""
        aria-hidden="true"
        className="hidden dark:block fixed top-0 right-0 w-[55vw] max-w-3xl object-contain pointer-events-none z-0 select-none"
        style={{
          opacity: 0.18,
          mixBlendMode: 'screen',
          maskImage: 'radial-gradient(ellipse 80% 80% at 70% 40%, black 30%, transparent 80%)',
          WebkitMaskImage: 'radial-gradient(ellipse 80% 80% at 70% 40%, black 30%, transparent 80%)',
        }}
      />

      <div className="relative z-10">
        <Navbar />

        <main className="container mx-auto px-4 md:px-8">

          {/* Hero Section */}
          <div className="pt-12 pb-10 md:pt-16 md:pb-12 max-w-2xl">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-blue-600/10 dark:bg-blue-500/20 p-2 rounded-xl">
                <FaGlobeAmericas className="text-blue-600 dark:text-blue-400 text-xl" />
              </div>
              <span className="text-blue-600 dark:text-blue-400 font-semibold text-sm tracking-wide uppercase">World Atlas</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-4 tracking-tight leading-tight">
              Explore the world <span>🌍</span>
            </h1>
            <p className="text-gray-500 dark:text-gray-400 text-lg leading-relaxed">
              Discover countries, capitals, regions and key information about every nation on Earth.
            </p>
          </div>

          {/* Stats Bar */}
          {!loading && !error && countries.length > 0 && (
            <div className="flex gap-6 mb-8 text-sm text-gray-500 dark:text-gray-400">
              <span>
                <strong className="text-gray-800 dark:text-gray-200">{countries.length}</strong> countries
              </span>
              {filteredCountries.length !== countries.length && (
                <span>
                  <strong className="text-blue-600 dark:text-blue-400">{filteredCountries.length}</strong> results
                </span>
              )}
            </div>
          )}

          {/* Search + Filter row */}
          <div className="flex flex-col sm:flex-row gap-3 mb-8">
            <SearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
            <RegionFilter region={region} setRegion={setRegion} />
          </div>

          {/* Content */}
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {Array.from({ length: 12 }).map((_, i) => (
                <SkeletonCard key={i} />
              ))}
            </div>
          ) : error ? (
            <div className="flex flex-col items-center justify-center py-24 text-center">
              <div className="text-5xl mb-4">😕</div>
              <h2 className="text-xl font-bold text-gray-800 dark:text-gray-200 mb-2">Something went wrong</h2>
              <p className="text-gray-500 dark:text-gray-400 max-w-sm">{error}</p>
            </div>
          ) : filteredCountries.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-24 text-center">
              <div className="text-5xl mb-4">🔍</div>
              <h2 className="text-xl font-bold text-gray-800 dark:text-gray-200 mb-2">No countries found</h2>
              <p className="text-gray-500 dark:text-gray-400 max-w-sm">
                Try adjusting your search or clearing the region filter.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {filteredCountries.map((country) => {
                const countryName = country.names?.common || country.name?.common;
                return <CountryCard key={countryName} country={country} />;
              })}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default Home;