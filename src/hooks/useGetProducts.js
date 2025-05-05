import { useQuery } from '@tanstack/react-query';
import { getProductsByCategory, getProductsBySubCategory } from '~/services/ProductService';

export const useGetProducts = ({ limit, page, sort, fromPrice, toPrice, id, idSub }) => {
    const {
        data: products,
        isLoading,
        isFetching,
    } = useQuery({
        queryKey: ['products', id, page, sort, fromPrice, toPrice, idSub],
        queryFn: () =>
            idSub
                ? getProductsBySubCategory(
                      limit,
                      page,
                      idSub,
                      sort,
                      fromPrice !== '' && Number(fromPrice),
                      toPrice !== '' && Number(toPrice),
                  )
                : getProductsByCategory(
                      limit,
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
    console.log(fromPrice, toPrice);

    return { products, isLoading, isFetching };
};
