import React, { useState } from 'react';
import FilterItem from '~/components/FilterItem/FilterItem';
import ProductItem from '~/components/ProductItem/ProductItem';
import { products, sortItem } from '~/constants';
import { LuFilter } from 'react-icons/lu';
import SidebarFilter from '~/components/SidebarFilter/SidebarFilter';

const CategoryPage = () => {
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
                    <select name="cars" id="cars">
                        {sortItem.map((item, index) => (
                            <option key={index} value={item}>
                                {item}
                            </option>
                        ))}
                        {/* <option value="saab">Saab</option>
                        <option value="mercedes">Mercedes</option>
                        <option value="audi">Audi</option> */}
                    </select>
                </div>

                <div className="list-product">
                    {products.map((item) => (
                        // <div className=''>
                        <ProductItem props={item} key={item.id} />
                        // </div>
                    ))}
                </div>
            </div>
            <SidebarFilter show={showSidebar} handleClose={() => setShowSidebar(false)} />
        </div>
    );
};

export default CategoryPage;
