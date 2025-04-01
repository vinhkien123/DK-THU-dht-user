import axios from 'axios';
import { API_CONFIG } from '~/configs/apiConfig';

const axiosInstance = axios.create({
    baseURL: API_CONFIG.BACKEND_URL,
    timeout: 1000,
    headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
    },
});

export default axiosInstance