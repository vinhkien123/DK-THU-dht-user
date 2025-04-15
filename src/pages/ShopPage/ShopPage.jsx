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
    // console.log(products);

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
            {products.length > 0 ? (
                <div className="list-product common-div">
                    {products.map((item) => (
                        <ProductItem key={item.id} props={item} />
                    ))}
                </div>
            ) : (
                <div className="common-div">
                    <h5>
                        Không tìm thấy sản phẩm từ "<span style={{ color: 'var(--button-color)' }}>{key}</span>".
                    </h5>
                </div>
            )}
        </ShopLayout>
    );
};

export default ShopPage;
