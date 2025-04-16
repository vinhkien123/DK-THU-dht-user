import { useQuery } from '@tanstack/react-query';
import React from 'react';
import { useParams } from 'react-router-dom';
import FeaturedCategories from '~/components/FeaturedCategories/FeaturedCategories';
import Pagination from '~/components/Pagination/Pagination';
import ProductItem from '~/components/ProductItem/ProductItem';
import ShopLayout from '~/layouts/ShopLayout/ShopLayout';
import { getProductsByCategory } from '~/services/ProductService';

const CategoryPage = () => {
    const { id } = useParams();
    // const [page, setPage] = useState(1)

    const { data: products, isLoading } = useQuery({
        queryKey: ['productsByCategory', id],
        queryFn: () => getProductsByCategory(12, 1, id),
    });

    if (isLoading) {
        return null;
    }

    console.log(products);

    return (
        <ShopLayout>
            <FeaturedCategories />
            <div className="list-product common-div">
                {products?.map((item) => (
                    // <div className=''>
                    <ProductItem props={item} key={item.id} />
                    // </div>
                ))}
                {/* <Pagination currentPage={page} length={products?.total} /> */}
            </div>
        </ShopLayout>
    );
};

export default CategoryPage;
