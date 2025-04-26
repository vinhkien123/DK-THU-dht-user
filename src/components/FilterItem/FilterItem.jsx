import React, { useState } from 'react';
import { IoCheckmarkDoneOutline } from 'react-icons/io5';
import { priceRange } from '~/constants';
import { useFilterItem } from '~/contexts/FilterItemContext';
import { justNumbers } from '~/utils/justNumbers';
import { numberWithDots } from '~/utils/numberWithDots';
import { FaRegCircleCheck } from 'react-icons/fa6';
import { FaRegCircle } from 'react-icons/fa';

const FilterItem = ({ onclose }) => {
    const { handlePriceRange, price, select: selectItem } = useFilterItem();
    const [fromPrice, setPromPrice] = useState(price.fromPrice && !selectItem ? price.fromPrice : '');
    const [toPrice, setToPrice] = useState(price.toPrice && !selectItem ? price.toPrice : '');
    const [select, setSelect] = useState(selectItem);
    const [alert, setAlert] = useState();
    console.log(price);

    // const [showSidebar, setShowSidebar] = useState(false);

    const handleSelect = (index, value) => {
        setSelect((pre) => index !== pre && index);
        setPromPrice('');
        setToPrice('');
        index !== select
            ? handlePriceRange(value.fromPrice, value.toPrice, index !== select && index)
            : handlePriceRange('', '');
        onclose();
    };

    const handleApply = () => {
        if (Number(toPrice) < Number(fromPrice)) {
            setAlert('Vui lòng điền khoảng giá phù hợp.');
        } else {
            handlePriceRange(fromPrice, toPrice);
            setSelect();
            onclose();
        }
    };

    return (
        <div className="filter-item-div">
            <div className="shared">
                <h5 className="my-3">KHOẢNG GIÁ</h5>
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
