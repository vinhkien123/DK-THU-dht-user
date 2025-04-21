import React, { createContext, useState, useContext, useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// 1. Tạo Context
const FilterItemContext = createContext();

// 2. Tạo Provider
export const FilterItemProvider = ({ children }) => {
    const location = useLocation();
    const [price, setPrice] = useState({
        fromPrice: '',
        toPrice: '',
    });

    const handlePriceRange = (fromPrice, toPrice) => {
        setPrice({
            fromPrice: fromPrice,
            toPrice: toPrice,
        });
    };

    useEffect(() => {
        return () => {
            setPrice({ fromPrice: '', toPrice: '' });
        };
    }, [location.pathname]);

    return (
        <FilterItemContext.Provider value={{ price, setPrice, handlePriceRange }}>
            {children}
        </FilterItemContext.Provider>
    );
};

// 3. Custom hook để dùng dễ hơn
export const useFilterItem = () => useContext(FilterItemContext);
