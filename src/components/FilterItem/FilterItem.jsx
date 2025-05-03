import React, { useEffect, useState } from 'react';
import { IoCheckmarkDoneOutline } from 'react-icons/io5';
import { priceRange } from '~/constants';
import { useFilterItem } from '~/contexts/FilterItemContext';
import { justNumbers } from '~/utils/justNumbers';
import { numberWithDots } from '~/utils/numberWithDots';
import { FaRegCircleCheck } from 'react-icons/fa6';
import { FaRegCircle } from 'react-icons/fa';
import { Form, Input } from 'antd';

const FilterItem = ({ onclose }) => {
    const { handlePriceRange, price, select: selectItem } = useFilterItem();
    const [select, setSelect] = useState(selectItem);
    const [alert, setAlert] = useState();
    const [form] = Form.useForm();

    useEffect(() => {
        if (price.fromPrice && !selectItem && price.toPrice) {
            form.setFieldsValue({ fromPrice: price.fromPrice, toPrice: price.toPrice });
        } else {
            form.setFieldsValue({ fromPrice: '', toPrice: '' });
        }
    }, [form, price, selectItem]);


    const handleSelect = (index, value) => {
        setSelect((pre) => index !== pre && index);
        form.resetFields();
        index !== select
            ? handlePriceRange(value.fromPrice, value.toPrice, index !== select && index)
            : handlePriceRange('', '');
        onclose();
    };

    const handleApply = () => {
        if (Number(form.getFieldValue('toPrice')) < Number(form.getFieldValue('fromPrice'))) {
            setAlert('Vui lòng điền khoảng giá phù hợp.');
        } else {
            handlePriceRange(form.getFieldValue('fromPrice'), form.getFieldValue('toPrice'));
            setSelect();
            onclose();
        }
    };

    return (
        <div className="filter-item-div">
            <div className="shared">
                <h5 className="my-3">KHOẢNG GIÁ</h5>
                {priceRange.map((item, index) => (
                    <div className="filter" key={index} onClick={() => handleSelect(index, item.value)}>
                        {index === select ? (
                            <FaRegCircleCheck size={16} className={`check ${index === select ? 'yes' : ''}`} />
                        ) : (
                            <FaRegCircle size={16} />
                        )}
                        <p className={`${index === select ? 'select' : ''}`}>{item.label}</p>
                    </div>
                ))}
                <div>
                    <Form form={form} className="d-flex gap-2 filter">
                        <Form.Item
                            name="fromPrice"
                            getValueProps={(value) => ({
                                value: value === '' ? value : numberWithDots(value),
                            })}
                        >
                            <Input
                                placeholder="Từ"
                                // value={fromPrice === '' ? fromPrice : numberWithDots(fromPrice)}
                                onChange={(e) => {
                                    // setPromPrice(justNumbers(e.target.value));
                                    setAlert();
                                    form.setFieldsValue({ fromPrice: justNumbers(e.target.value) });
                                }}
                            />
                        </Form.Item>
                        <Form.Item
                            name="toPrice"
                            getValueProps={(value) => ({
                                value: value === '' ? value : numberWithDots(value),
                            })}
                        >
                            <Input
                                placeholder="Đến"
                                // value={toPrice === '' ? toPrice : numberWithDots(toPrice)}
                                onChange={(e) => {
                                    form.setFieldsValue({ toPrice: justNumbers(e.target.value) });
                                    setAlert();
                                }}
                            />
                        </Form.Item>
                    </Form>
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
