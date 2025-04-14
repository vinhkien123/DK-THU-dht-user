import { useQuery } from '@tanstack/react-query';
import { profile } from '~/services/AuthServices';

export const useProfile = () => {
    const access_token = localStorage.getItem('access_token');
    const { data, isLoading, refetch, isError } = useQuery({
        queryKey: ['profile', access_token],
        enabled: !!access_token,
        queryFn: () => profile(),
        staleTime: 10 * 60 * 1000,
    });

    return { data, isLoading, isError, refetch };
};
