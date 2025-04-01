import React from 'react';
import { priceRange } from '~/constants';

const FilterItem = () => {
    return (
        <div className="filter-item-div">
            <div className='shared'>
                <h5></h5>
            </div>
            <div className="shared">
                <h5>KHOẢNG GIÁ</h5>
                <hr />
                {priceRange.map((item, index) => (
                    <div key={index}>
                        <input type="checkbox" id={item} value={item} />
                        <label htmlFor={item}>{item}</label>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default FilterItem;
