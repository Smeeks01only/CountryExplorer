import { FaSearch } from 'react-icons/fa';

function SearchBar({ searchQuery, setSearchQuery }) {
  return (
    <div className="relative w-full md:w-[500px] lg:w-[580px]">
      <div className="absolute inset-y-0 left-0 flex items-center pl-5 pointer-events-none">
        <FaSearch className="text-gray-400 dark:text-gray-500 text-sm" />
      </div>
      <input
        id="country-search"
        type="text"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        className="block w-full py-3.5 pl-12 pr-4 text-sm text-gray-900 dark:text-white bg-white dark:bg-input-dark border border-border-light dark:border-border-dark rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder-gray-400 dark:placeholder-gray-500 shadow-sm"
        placeholder="Search for a country..."
      />
    </div>
  );
}

export default SearchBar;