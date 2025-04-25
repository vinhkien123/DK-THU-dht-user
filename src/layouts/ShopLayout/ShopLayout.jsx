import React, { useState } from 'react';
import { LuFilter } from 'react-icons/lu';
import FilterItem from '~/components/FilterItem/FilterItem';
import SidebarFilter from '~/components/SidebarFilter/SidebarFilter';
import { sortItem } from '~/constants';

const ShopLayout = ({ children, onSort }) => {
    const [showSidebar, setShowSidebar] = useState(false);

    return (
        <div className="catelogy-page-contaner">
            <div className="catelogy-filter">
                <FilterItem />
            </div>
            <div className="catelogy-right">
                <div className="bar-sort">
                    <div onClick={() => setShowSidebar(true)}>
                        <LuFilter size={20} />
                        <p>Chọn bộ lọc</p>
                    </div>
                    <select name="cars" id="cars" onChange={(e) => onSort(e.target.value)}>
                        {sortItem.map((item, index) => (
                            <option key={index} value={item.value}>
                                {item.label}
                            </option>
                        ))}
                    </select>
                </div>
                <div style={{ height: '100%' }}>{children}</div>
            </div>
            <SidebarFilter show={showSidebar} handleClose={() => setShowSidebar(false)} />
        </div>
    );
};

export default ShopLayout;
