import React from 'react';
import { InputGroup } from 'react-bootstrap';
import Form from 'react-bootstrap/Form';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons';

const Search = () => {
    return (
        <div className="search-bar">
            {/* <div className="search-bar">
                <FontAwesomeIcon icon={faMagnifyingGlass} className="mx-3" color="gray" />
                <input type="text" className="input-search" placeholder="Bạn cần tìm kiếm sản phẩm gì?" />
                <button className="button-search">Tìm kiếm</button>
            </div> */}
            <FontAwesomeIcon icon={faMagnifyingGlass} color="gray" className="icon-search" />
            <input type="text" className="input-search" placeholder="Bạn cần tìm kiếm sản phẩm gì?" />
            <div className="button-search">
                <p>Tìm kiếm</p>
            </div>
        </div>
    );
};

export default Search;
