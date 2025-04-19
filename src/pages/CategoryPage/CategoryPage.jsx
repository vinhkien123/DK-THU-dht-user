import { useQuery } from '@tanstack/react-query';
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import FeaturedCategories from '~/components/FeaturedCategories/FeaturedCategories';
import Pagination from '~/components/Pagination/Pagination';
import ProductItem from '~/components/ProductItem/ProductItem';
import ShopLayout from '~/layouts/ShopLayout/ShopLayout';
import { getProductsByCategory } from '~/services/ProductService';

const CategoryPage = () => {
    const { id } = useParams();
    const [page, setPage] = useState(1);

    const { data: products, isLoading } = useQuery({
        queryKey: ['productsByCategory', id, page],
        queryFn: () => getProductsByCategory(12, page, id),
    });

    useEffect(() => {
        setPage(1);
    }, [id]);

    if (isLoading) {
        return null;
    }

    // console.log(products);

    return (
        <ShopLayout>
            <FeaturedCategories />
            {products?.array.length > 0 ? (
                <div className="common-div">
                    <div className="list-product">
                        {products?.array.map((item) => (
                            <ProductItem props={item} key={item.id} />
                        ))}
                    </div>
                    <Pagination currentPage={page} length={products?.total} limit={12} onCurrentPage={setPage} />
                </div>
            ) : (
                <div className="common-div py-5">
                    <h5>Không có sản phẩm nào.</h5>
                </div>
            )}
        </ShopLayout>
    );
};

export default CategoryPage;
