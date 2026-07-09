import { FaFilter, FaChevronDown } from 'react-icons/fa';

function RegionFilter({ region, setRegion }) {
  return (
    <div className="relative w-full md:w-52">
      <div className="absolute inset-y-0 left-0 flex items-center pl-5 pointer-events-none">
        <FaFilter className="text-gray-400 dark:text-gray-500 text-sm" />
      </div>
      <select
        id="region-filter"
        value={region}
        onChange={(e) => setRegion(e.target.value)}
        className="block w-full py-3.5 pl-12 pr-10 text-sm text-gray-900 dark:text-white bg-white dark:bg-input-dark border border-border-light dark:border-border-dark rounded-2xl appearance-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent cursor-pointer shadow-sm"
      >
        <option value="">Filter by Region</option>
        <option value="Africa">Africa</option>
        <option value="Americas">Americas</option>
        <option value="Asia">Asia</option>
        <option value="Europe">Europe</option>
        <option value="Oceania">Oceania</option>
      </select>
      <div className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none">
        <FaChevronDown className="text-gray-400 dark:text-gray-500 text-xs" />
      </div>
    </div>
  );
}

export default RegionFilter;