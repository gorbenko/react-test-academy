import { createContext, useContext, useState, useMemo } from 'react';

const AppContext = createContext(undefined);

export const AppProvider = ({ children }) => {
    const initialCart = localStorage.getItem('cart') || [];

    const [cart, setCart] = useState(initialCart);
    const [products, setProducts] = useState([]);

    const value = useMemo(
        () => ({ cart, setCart, products, setProducts }),
        [cart, products]
    );

    return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within an AppProvider');
  return context;
};