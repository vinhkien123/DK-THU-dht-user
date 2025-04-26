import React from 'react';
import { sortItem } from '~/constants';

const SortItem = ({ onSort }) => {
    return (
        <div className="filter-item-div" style={{ width: '100%', marginTop: 0 }}>
            <div className="shared">
                <h5 className="my-3">SẮP XẾP</h5>
                {/* <hr /> */}
                <select className="input-decor" name="cars" id="cars" onChange={(e) => onSort(e.target.value)}>
                    {sortItem.map((item, index) => (
                        <option key={index} value={item.value}>
                            {item.label}
                        </option>
                    ))}
                </select>
            </div>
        </div>
    );
};

export default SortItem;
