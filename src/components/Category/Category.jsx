import React from 'react';
import { listCate } from '~/constants';

const Category = ({ onHover, onMouseEnter, onMouseLeave }) => {
    return (
        <div onMouseEnter={onMouseEnter} onMouseLeave={onMouseLeave}>
            <ul className="cate-list">
                {listCate.map((cate, index) => (
                    <li
                        className="cate-item"
                        key={index}
                        onMouseEnter={() => onHover(true)}
                        onMouseLeave={() => onHover(false)}
                    >
                        <img src={cate.img} style={{ width: '20px' }} alt="" />
                        <span className="ms-2">{cate.name}</span>
                    </li>
                ))}
                <li className="cate-text">Xem tất cả chuyên mục</li>
            </ul>
        </div>
    );
};

export default Category;
