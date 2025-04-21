import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import FeaturedCategories from '~/components/FeaturedCategories/FeaturedCategories';
import Loading from '~/components/Loading/Loading';
import Pagination from '~/components/Pagination/Pagination';
import ProductItem from '~/components/ProductItem/ProductItem';
import { useFilterItem } from '~/contexts/FilterItemContext';
import { useGetProducts } from '~/hooks/useGetProducts';
import ShopLayout from '~/layouts/ShopLayout/ShopLayout';

const CategoryPage = () => {
    const { id } = useParams();

    const [page, setPage] = useState(1);
    // const location = useLocation();
    const [sort, setSort] = useState('');
    const { price } = useFilterItem();

    const { products, isFetching } = useGetProducts({
        page,
        id,
        sort,
        fromPrice: price.fromPrice,
        toPrice: price.toPrice,
    });

    useEffect(() => {
        setPage(1);
    }, [id]);

    console.log(sort, price);

    // Bỏ đoạn return <Loading /> hoàn toàn

    return (
        <ShopLayout onSort={setSort}>
            <FeaturedCategories />

            {isFetching ? (
                <Loading />
            ) : products?.array.length > 0 ? (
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
