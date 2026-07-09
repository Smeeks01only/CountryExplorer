import { createContext, useState, useEffect, useContext } from 'react';

const FavouritesContext = createContext();

export function FavouritesProvider({ children }) {
  const [favourites, setFavourites] = useState(() => {
    const saved = localStorage.getItem('favourites');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('favourites', JSON.stringify(favourites));
  }, [favourites]);

  const toggleFavourite = (country) => {
    setFavourites(prev => {
      const isFav = prev.some(f => f.name.common === country.name.common);
      if (isFav) {
        return prev.filter(f => f.name.common !== country.name.common);
      } else {
        return [...prev, country];
      }
    });
  };

  const isFavourite = (countryName) => {
    return favourites.some(f => f.name.common === countryName);
  };

  return (
    <FavouritesContext.Provider value={{ favourites, toggleFavourite, isFavourite }}>
      {children}
    </FavouritesContext.Provider>
  );
}

export function useFavourites() {
  return useContext(FavouritesContext);
}
