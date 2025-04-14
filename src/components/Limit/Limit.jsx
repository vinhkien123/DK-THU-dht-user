import React from 'react';

const Limit = ({ limit, onLimit, type }) => {
    return (
        <div className="d-flex align-items-center gap-2 justify-content-end my-3">
            <p>Hiển thị</p>
            <select name="" id="" value={limit} onChange={(e) => onLimit(e.target.value)} className="limit-select">
                <option value="5">5</option>
                <option value="10">10</option>
                <option value="20">20</option>
            </select>
            <p>{type}</p>
        </div>
    );
};

export default Limit;
