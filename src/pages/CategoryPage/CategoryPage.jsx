import React from 'react';
import FeaturedCategories from '~/components/FeaturedCategories/FeaturedCategories';
import ShopLayout from '~/layouts/ShopLayout/ShopLayout';

const CategoryPage = () => {
    return (
        <ShopLayout>
            <FeaturedCategories />
            <div className="list-product">
                {/* {products.map((item) => (
                        // <div className=''>
                        <ProductItem props={item} key={item.id} />
                        // </div>
                    ))} */}
            </div>
        </ShopLayout>
    );
};

export default CategoryPage;
