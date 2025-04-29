import { useQuery } from '@tanstack/react-query';
import { useParams } from 'react-router-dom';
import { getProductsByCategory, getProductsBySubCategory } from '~/services/ProductService';

export const useGetProducts = ({ page, sort, fromPrice, toPrice }) => {
    const { id, idSub } = useParams();

    const {
        data: products,
        isLoading,
        isFetching,
    } = useQuery({
        queryKey: ['products', id, page, sort, fromPrice, toPrice, idSub],
        queryFn: () =>
            idSub
                ? getProductsBySubCategory(
                      12,
                      page,
                      idSub,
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
