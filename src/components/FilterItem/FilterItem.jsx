import React, { useState } from 'react';
import { IoCheckmarkDoneOutline } from 'react-icons/io5';
import { priceRange } from '~/constants';
import { useFilterItem } from '~/contexts/FilterItemContext';
import { justNumbers } from '~/utils/justNumbers';
import { numberWithDots } from '~/utils/numberWithDots';
import { FaRegCircleCheck } from 'react-icons/fa6';
import { FaRegCircle } from 'react-icons/fa';

const FilterItem = () => {
    const [fromPrice, setPromPrice] = useState('');
    const [toPrice, setToPrice] = useState('');
    const [select, setSelect] = useState();
    const [alert, setAlert] = useState();

    const { handlePriceRange } = useFilterItem();

    const handleSelect = (index, value) => {
        setSelect((pre) => index !== pre && index);
        setPromPrice('');
        setToPrice('');
        handlePriceRange(value.fromPrice, value.toPrice);
    };

    const handleApply = () => {
        if (Number(toPrice) < Number(fromPrice)) {
            setAlert('Vui lòng điền khoảng giá phù hợp.');
        } else {
            handlePriceRange(fromPrice, toPrice);
            setSelect();
        }
    };

    return (
        <div className="filter-item-div">
            <div className="shared">
                <h5></h5>
            </div>
            <div className="shared">
                <h5>KHOẢNG GIÁ</h5>
                <hr />
                {priceRange.map((item, index) => (
                    <div key={index} onClick={() => handleSelect(index, item.value)}>
                        {/* <input name='checkPrice' type="radio" id={item} value={item} />
                        <label htmlFor={item}>{item}</label> */}
                        {/* <IoCheckmarkDoneOutline className={`check ${index === select ? 'yes' : ''}`} /> */}
                        {index === select ? (
                            <FaRegCircleCheck size={16} className={`check ${index === select ? 'yes' : ''}`} />
                        ) : (
                            <FaRegCircle size={16} />
                        )}
                        <p className={`${index === select ? 'select' : ''}`}>{item.label}</p>
                    </div>
                ))}
                <div className="d-flex gap-2">
                    <input
                        className="input-decor"
                        name="account"
                        type="text"
                        placeholder="Từ"
                        value={fromPrice === '' ? fromPrice : numberWithDots(fromPrice)}
                        onChange={(e) => {
                            setPromPrice(justNumbers(e.target.value));
                            setAlert();
                        }}
                    />
                    <input
                        className="input-decor"
                        name="account"
                        type="text"
                        placeholder="Đến"
                        value={toPrice === '' ? toPrice : numberWithDots(toPrice)}
                        onChange={(e) => {
                            setToPrice(justNumbers(e.target.value));
                            setAlert();
                        }}
                    />
                </div>
                <p className="my-2" style={{ color: 'var(--button-color)' }}>
                    {alert}
                </p>
                <div className="button-pay d-flex justify-content-center" onClick={() => handleApply()}>
                    <p>Áp dụng</p>
                </div>
            </div>
        </div>
    );
};

export default FilterItem;
