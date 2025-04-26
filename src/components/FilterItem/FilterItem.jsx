import React, { useState } from 'react';
import { IoCheckmarkDoneOutline } from 'react-icons/io5';
import { priceRange } from '~/constants';
import { useFilterItem } from '~/contexts/FilterItemContext';
import { justNumbers } from '~/utils/justNumbers';
import { numberWithDots } from '~/utils/numberWithDots';
import { FaRegCircleCheck } from 'react-icons/fa6';
import { FaRegCircle } from 'react-icons/fa';
import { LuFilter } from 'react-icons/lu';

const FilterItem = () => {
    const [fromPrice, setPromPrice] = useState('');
    const [toPrice, setToPrice] = useState('');
    const [select, setSelect] = useState();
    const [alert, setAlert] = useState();
    // const [showSidebar, setShowSidebar] = useState(false);

    const { handlePriceRange } = useFilterItem();

    const handleSelect = (index, value) => {
        setSelect((pre) => index !== pre && index);
        setPromPrice('');
        setToPrice('');
        index !== select ? handlePriceRange(value.fromPrice, value.toPrice) : handlePriceRange('', '');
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
            {/* <div className="shared">
                <h5></h5>
                <div className="bar-sort">
                    <select name="cars" id="cars" onChange={(e) => onSort(e.target.value)}>
                        {sortItem.map((item, index) => (
                            <option key={index} value={item.value}>
                                {item.label}
                            </option>
                        ))}
                    </select>
                </div>
            </div> */}
            <div className="shared">
                <h5 className="my-3">KHOẢNG GIÁ</h5>
                {/* <div className="green-bar"></div> */}
                {priceRange.map((item, index) => (
                    <div key={index} onClick={() => handleSelect(index, item.value)}>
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
