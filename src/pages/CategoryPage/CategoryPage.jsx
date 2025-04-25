import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import images from '~/assets/images';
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

    const { products, isFetching, isLoading } = useGetProducts({
        page,
        id,
        sort,
        fromPrice: price.fromPrice,
        toPrice: price.toPrice,
    });

    useEffect(() => {
        setPage(1);
    }, [id]);

    // if (isLoading) {
    //     return <Loading />;
    // }

    // console.log(sort, price);

    // Bỏ đoạn return <Loading /> hoàn toàn

    return (
        <ShopLayout onSort={setSort}>
            <div style={{ height: '100%' }} className="d-flex flex-column">
                <div className="common-div" style={{ marginTop: 0 }}>
                    <FeaturedCategories />
                </div>

                {isLoading ? (
                    <Loading />
                ) : products.array.length > 0 ? (
                    <>
                        <div className="common-div" style={{ height: '100%' }}>
                            <div className="list-product">
                                {products.array.map((item) => (
                                    <ProductItem props={item} key={item.id} />
                                ))}
                            </div>
                            <Pagination
                                currentPage={page}
                                length={products?.total}
                                limit={12}
                                onCurrentPage={setPage}
                            />
                        </div>
                        {isFetching && <p>dang tai du lieu</p>}
                    </>
                ) : (
                    <div className="common-div" style={{ height: '100%' }}>
                        <img
                            src={images.noproducts}
                            className="mt-5 mx-auto d-block"
                            style={{ height: '150px', width: 'auto' }}
                            alt=""
                        />
                        <h5 className="text-center mt-3">Không có sản phẩm nào</h5>
                    </div>
                )}
            </div>
        </ShopLayout>
    );
};

export default CategoryPage;
