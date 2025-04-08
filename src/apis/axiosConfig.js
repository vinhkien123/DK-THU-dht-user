import axios from 'axios';
import { API_CONFIG } from '~/configs/apiConfig';

const axiosInstance = axios.create({
    baseURL: API_CONFIG.BACKEND_URL,
    timeout: 100000,
    headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
    },
});

// axiosInstance.interceptors.request.use(
//     (config) => {
//         // Add auth token
//         // const token = Cookies.get(ACCESS_TOKEN_KEY);
//         // const token = localStorage.getItem(ACCESS_TOKEN_KEY);
//         const token = useSelector((state) => state.auth.accessToken);

//         if (token) {
//             config.headers.Authorization = `Bearer ${token}`;
//         }

//         // Add language
//         config.headers['Accept-Language'] = 'vi';

//         return config;
//     },
//     (error) => Promise.reject(error),
// );

export default axiosInstance;
