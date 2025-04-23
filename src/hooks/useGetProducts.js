import { useQuery } from '@tanstack/react-query';
import { useLocation } from 'react-router-dom';
import { getProductsByCategory, getProductsBySubCategory } from '~/services/ProductService';

export const useGetProducts = ({ page, id, sort, fromPrice, toPrice }) => {
    const location = useLocation();

    const {
        data: products,
        isLoading,
        isFetching,
    } = useQuery({
        queryKey: ['products', id, page, sort, fromPrice, toPrice],
        queryFn: () =>
            location.state?.from === 'sub'
                ? getProductsBySubCategory(
                      12,
                      page,
                      id,
                      sort,
                      fromPrice !== '' && Number(fromPrice),
                      toPrice !== '' && Number(toPrice),
                  )
                : getProductsByCategory(
                      12,
                      page,
                      id,
                      sort,
                      fromPrice !== '' && Number(fromPrice),
                      toPrice !== '' && Number(toPrice),
                  ),
        staleTime: 1000 * 60 * 5,
        keepPreviousData: true,
        suspense: true,
        // enabled: toPrice !== 0,
    });

    return { products, isLoading, isFetching };
};
