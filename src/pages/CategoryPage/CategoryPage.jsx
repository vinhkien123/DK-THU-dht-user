import React, { useEffect, useState } from 'react';
import { useLocation, useParams } from 'react-router-dom';
import images from '~/assets/images';
import FeaturedCategories from '~/components/FeaturedCategories/FeaturedCategories';
import Pagination from '~/components/Pagination/Pagination';
import ProductItem from '~/components/ProductItem/ProductItem';
import { useFilterItem } from '~/contexts/FilterItemContext';
import { useGetProducts } from '~/hooks/useGetProducts';
import ShopLayout from '~/layouts/ShopLayout/ShopLayout';

const CategoryPage = () => {
    const { id } = useParams();
    const location = useLocation();
    // console.log(location);

    const [page, setPage] = useState(1);
    const { price, sort } = useFilterItem();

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

    return (
        <ShopLayout>
            <div style={{ height: '100%' }} className="d-flex flex-column motion">
                <div className="common-div" style={{ marginTop: 0 }}>
                    <FeaturedCategories />
                </div>

                <div className="common-div" style={{ height: '100%' }}>
                    <h4>{location.state.name.toUpperCase()}</h4>
                    <div className="green-bar"></div>
                    <div className="mt-4">
                        {products.array.length > 0 ? (
                            <>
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
                                {isFetching && <p>dang tai du lieu</p>}
                            </>
                        ) : (
                            <div className="motion">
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
                </div>
            </div>
        </ShopLayout>
    );
};

export default CategoryPage;
