import axios from 'axios';
import { API_CONFIG } from '~/configs/apiConfig';
import { store } from '~/store';

const axiosInstance = axios.create({
    baseURL: API_CONFIG.BACKEND_URL,
    timeout: 100000,
    headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
    },
});

axiosInstance.interceptors.request.use(
    (config) => {
        // Add auth token
        // const token = Cookies.get(ACCESS_TOKEN_KEY);
        // const token = localStorage.getItem('access_token');
        // const token = JSON.parse(JSON.parse(localStorage.getItem('persist:root')).auth).token;
        const state = store.getState();
        const token = state.auth?.token;

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        // Add language
        config.headers['Accept-Language'] = 'vi';

        return config;
    },
    (error) => Promise.reject(error),
);

axiosInstance.interceptors.response.use(
    (response) => response,
    (error) => {
        // Xử lý lỗi ví dụ: thông báo nếu token hết hạn
        if (error.response && error.response.status === 401) {
            // Xử lý lỗi 401 (chưa xác thực) tại đây, ví dụ: điều hướng đến trang đăng nhập
            localStorage.removeItem('persist:root');
            // localStorage.removeItem('access_token');
            window.location.reload();
        }
        return Promise.reject(error);
    },
);

export default axiosInstance;
