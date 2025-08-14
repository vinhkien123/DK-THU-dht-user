import { useQuery } from '@tanstack/react-query';
import { useSelector } from 'react-redux';
import { profile } from '~/services/AuthServices';

export const useProfile = () => {
    const token = useSelector((state) => state.auth.token);

    const { data, isLoading, refetch, isError } = useQuery({
        queryKey: ['profile', token],
        enabled: !!token,
        queryFn: () => profile(),
        // staleTime: 10 * 60 * 1000,
    });
    // console.log(data, isLoading, isError, refetch);

    return { data, isLoading, isError, refetch };
};
