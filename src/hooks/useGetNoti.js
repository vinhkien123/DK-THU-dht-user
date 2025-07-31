import { useQuery } from '@tanstack/react-query';
import { notifications } from '~/services/UserServices';

export const useGetNoti = ({ page }) => {
    const { data, isLoading, isError, refetch } = useQuery({
        queryKey: ['notifications', page],
        queryFn: () => notifications(10, page),
    });

    return { data, isLoading, isError, refetch };
};
