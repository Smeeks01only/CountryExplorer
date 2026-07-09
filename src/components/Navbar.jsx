import { Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { FaMoon, FaSun, FaRegHeart, FaGlobeAmericas, FaCommentDots, FaChevronDown } from 'react-icons/fa';

function Navbar() {
  const { theme, toggleTheme } = useTheme();

  return (
    <nav className="sticky top-0 z-50 bg-white/90 dark:bg-secondary/90 backdrop-blur-md border-b border-border-light dark:border-border-dark transition-all duration-300">
      <div className="container mx-auto px-4 md:px-8 py-4 flex justify-between items-center">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="bg-gradient-to-br from-blue-500 to-blue-700 text-white p-2 rounded-xl shadow-md group-hover:shadow-blue-500/40 transition-shadow duration-300">
            <FaGlobeAmericas className="text-lg" />
          </div>
          <span className="text-lg md:text-xl font-bold tracking-tight text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
            Country Explorer
          </span>
        </Link>

        {/* Nav Actions */}
        <div className="flex items-center gap-3 md:gap-5 text-sm">
          <Link
            to="/favourites"
            className="flex items-center gap-2 font-medium px-3 py-2 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 text-gray-600 dark:text-gray-300 hover:text-red-500 dark:hover:text-red-400 transition-all"
          >
            <FaRegHeart className="text-red-500 text-base" />
            <span className="hidden sm:inline">Favourites</span>
          </Link>

          <button
            id="theme-toggle"
            onClick={toggleTheme}
            className="flex items-center gap-2 font-medium px-3 py-2 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-900/20 text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-all"
          >
            {theme === 'dark'
              ? <FaSun className="text-yellow-400 text-base" />
              : <FaMoon className="text-gray-500 text-base" />}
            <span className="hidden sm:inline">{theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</span>
          </button>

          <button className="hidden md:flex items-center gap-2 bg-gray-100 dark:bg-input-dark border border-border-light dark:border-border-dark px-4 py-2 rounded-full font-medium hover:border-blue-400 transition-all text-gray-700 dark:text-gray-300 text-xs">
            <div className="bg-gradient-to-br from-blue-500 to-blue-700 text-white p-1 rounded-full">
              <FaCommentDots className="text-[10px]" />
            </div>
            <span>Chat</span>
            <FaChevronDown className="text-[10px] text-gray-400 ml-0.5" />
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;