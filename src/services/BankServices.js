import axiosInstance from '~/apis/axiosConfig';

export const depositBank = async () => {
    try {
        const response = await axiosInstance.get(`/ecommerce/depositBank`);
        return response.data.data;
    } catch (error) {
        // showToast(error.response.data.message, 'error');
        console.log(error);
    }
};
