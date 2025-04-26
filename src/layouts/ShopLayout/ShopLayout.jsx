import React, { useState } from 'react';
import { LuFilter } from 'react-icons/lu';
import FilterItem from '~/components/FilterItem/FilterItem';
import SidebarFilter from '~/components/SidebarFilter/SidebarFilter';
import SortItem from '~/components/SortItem/SortItem';
// import { sortItem } from '~/constants';

const ShopLayout = ({ children }) => {
    const [showSidebar, setShowSidebar] = useState(false);

    return (
        <div className="catelogy-page-contaner motion">
            <div className="catelogy-filter">
                <SortItem />
                <FilterItem />
            </div>
            <div className="catelogy-right">
                <div className="bar-sort">
                    <div onClick={() => setShowSidebar(true)} style={{ color: 'var(--primary)' }}>
                        <LuFilter size={20} />
                        <p>Chọn bộ lọc</p>
                    </div>
                </div>
                <div style={{ height: '100%' }}>
                    {children}
                </div>
            </div>
            <SidebarFilter show={showSidebar} handleClose={() => setShowSidebar(false)} />
        </div>
    );
};

export default ShopLayout;
