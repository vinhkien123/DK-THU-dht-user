import { AxiosError } from 'axios';
import { useEffect, useState } from 'react';

export const useGetAll = (getAPI) => {
    const [data, setData] = useState([]);
    

    useEffect(() => {
        const fetch = async () => {
            try {
                const data = await getAPI();
                setData(data);
            } catch (error) {
                if (error instanceof AxiosError) {
                    // message.error(error.response?.data.message);
                }
            }
        };
        fetch();
    }, [getAPI]);

    return { data };
};
