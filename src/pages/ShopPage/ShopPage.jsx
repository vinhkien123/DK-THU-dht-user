import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import images from '~/assets/images';
import FeaturedCategories from '~/components/FeaturedCategories/FeaturedCategories';
import ProductItem from '~/components/ProductItem/ProductItem';
import ShopLayout from '~/layouts/ShopLayout/ShopLayout';
import { search } from '~/services/ProductService';

const ShopPage = () => {
    const [searchParams] = useSearchParams();
    const key = searchParams.get('key');
    const [products, setProducts] = useState([]);
    console.log(searchParams);
    // const [page, setPage] = useState(1);

    useEffect(() => {
        const fetch = async () => {
            const data = await search(key);
            setProducts(data);
        };
        fetch();
    }, [key]);

    return (
        <ShopLayout>
            {/* <FeaturedCategories /> */}
            <div style={{ height: '100%' }} className="d-flex flex-column motion">
                {products.length > 0 ? (
                    <div className="common-div" style={{ height: '100%', marginTop: 0 }}>
                        <h4>
                            Kết quả tìm kiếm với từ khóa "
                            <span style={{ color: 'var(--button-color)' }}>{key}</span>"
                        </h4>
                        <div className="green-bar"></div>
                        <div className="list-product">
                            {products.map((item) => (
                                <ProductItem key={item.id} props={item} />
                            ))}
                        </div>
                        {/* <Pagination currentPage={page} length={products?.total} limit={12} onCurrentPage={setPage} /> */}
                    </div>
                ) : (
                    <div className="common-div" style={{ height: '100%', marginTop: 0 }}>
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

export default ShopPage;
