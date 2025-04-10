import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import FeaturedCategories from '~/components/FeaturedCategories/FeaturedCategories';
import ProductItem from '~/components/ProductItem/ProductItem';
import ShopLayout from '~/layouts/ShopLayout/ShopLayout';
import { search } from '~/services/ProductService';

const ShopPage = () => {
    const [searchParams] = useSearchParams();
    const key = searchParams.get('key');
    const [products, setProducts] = useState([]);
    console.log(products);

    useEffect(() => {
        const fetch = async () => {
            const data = await search(key);
            setProducts(data);
        };
        fetch();
    }, [key]);

    return (
        <ShopLayout>
            <FeaturedCategories />
            <div className="list-product">
                {products.map((item) => (
                    <ProductItem key={item.id} props={item} />
                    // <div></div>
                ))}
            </div>
        </ShopLayout>
    );
};

export default ShopPage;
