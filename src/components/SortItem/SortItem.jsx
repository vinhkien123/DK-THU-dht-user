import { Form, Select } from 'antd';
import React, { useEffect } from 'react';
import { sortItem } from '~/constants';
import { useFilterItem } from '~/contexts/FilterItemContext';

const SortItem = ({ onclose }) => {
    const { sort, handleSort } = useFilterItem();
    const [form] = Form.useForm();

    useEffect(() => {
        form.setFieldsValue({sort: sort})
    }, [form, sort])
    

    return (
        <div className="filter-item-div" style={{ width: '100%', marginTop: 0 }}>
            <div className="shared">
                <h5 className="my-3">SẮP XẾP</h5>
                {/* <hr /> */}
                <Form form={form}>
                    <Form.Item name="sort">
                        <Select
                            // defaultValue={sortItem[0].value}
                            style={{ width: '260px' }}
                            onChange={(e) => {
                                form.setFieldsValue({ sort: e });
                                handleSort(e);
                                onclose();
                            }}
                        >
                            {sortItem.map((item, index) => (
                                <Select.Option key={index} value={item.value}>
                                    {item.label}
                                </Select.Option>
                            ))}
                        </Select>
                    </Form.Item>
                </Form>
            </div>
        </div>
    );
};

export default SortItem;
