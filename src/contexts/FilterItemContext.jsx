import React, { createContext, useState, useContext, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { sortItem } from '~/constants';

// 1. Tạo Context
const FilterItemContext = createContext();

// 2. Tạo Provider
export const FilterItemProvider = ({ children }) => {
    const location = useLocation();
    const [sort, setSort] = useState(sortItem[0].value);
    const [select, setSelect] = useState();
    const [price, setPrice] = useState({
        fromPrice: '',
        toPrice: '',
    });
    // console.log(location);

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
            if (!location.pathname.startsWith('/shop')) {
                setPrice({ fromPrice: '', toPrice: '' });
                setSelect();
                setSort(sortItem[0].value);
            }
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
