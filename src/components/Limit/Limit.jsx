import { Select } from 'antd';
import React from 'react';

const Limit = ({ limit, onLimit, type }) => {
    return (
        <div className="d-flex align-items-center gap-2 justify-content-end my-3">
            <p>Hiển thị</p>
            <Select
                variant="underlined"
                name=""
                id=""
                value={limit}
                onChange={(e) => onLimit(e)}
                // className="limit-select"
                style={{ padding: '5px 10px' }}
            >
                <Select.Option value="20">20</Select.Option>
                <Select.Option value="50">50</Select.Option>
                <Select.Option value="100">100</Select.Option>
            </Select>
            <p>{type}</p>
        </div>
    );
};

export default Limit;
