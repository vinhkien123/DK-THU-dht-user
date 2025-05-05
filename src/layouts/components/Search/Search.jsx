import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons';
import { useNavigate } from 'react-router-dom';

const Search = () => {
    const [key, setKey] = useState('');
    const navigate = useNavigate();

    const handleSearch = async (e) => {
        e.preventDefault();
        key !== '' && navigate(`/search?key=${key}`);
    };

    return (
        <form className="search-bar" onSubmit={handleSearch}>
            <FontAwesomeIcon icon={faMagnifyingGlass} color="gray" className="icon-search" />
            <input
                type="text"
                className="input-search"
                placeholder="Bạn cần tìm kiếm sản phẩm gì?"
                value={key}
                onChange={(e) => setKey(e.target.value)}
            />
            <button type="submit" className="button-search">
                <p>Tìm kiếm</p>
                <FontAwesomeIcon icon={faMagnifyingGlass} color="gray" className="icon-search-end" />
            </button>
        </form>
    );
};

export default Search;
