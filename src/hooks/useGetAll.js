import { useQuery } from '@tanstack/react-query';
import { getAllCategory } from '~/services/CategoryService';

export const useGetAll = () => {
    const { data, isLoading, isError, refetch } = useQuery({
        queryKey: ['categories'], // Phải luôn sử dụng queryKey dưới dạng mảng
        queryFn: getAllCategory, // Hàm gọi API
    });
    // console.log(data, isLoading, isError, refetch);
    

    return { data, isLoading, isError, refetch };
};
