import React, { createContext, useState, useContext, useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// 1. Tạo Context
const FilterItemContext = createContext();

// 2. Tạo Provider
export const FilterItemProvider = ({ children }) => {
    const location = useLocation();
    const [sort, setSort] = useState();
    const [select, setSelect] = useState();
    const [price, setPrice] = useState({
        fromPrice: '',
        toPrice: '',
    });

    const handleSort = (value) => {
        setSort(value);
    };

    const handlePriceRange = (fromPrice, toPrice, select) => {
        setPrice({
            fromPrice: fromPrice,
            toPrice: toPrice,
        });
        setSelect(select);
    };

    useEffect(() => {
        return () => {
            setPrice({ fromPrice: '', toPrice: '' });
            setSelect(false);
        };
    }, [location.pathname]);

    return (
        <FilterItemContext.Provider value={{ price, setPrice, handlePriceRange, select, sort, handleSort }}>
            {children}
        </FilterItemContext.Provider>
    );
};

// 3. Custom hook để dùng dễ hơn
export const useFilterItem = () => useContext(FilterItemContext);
