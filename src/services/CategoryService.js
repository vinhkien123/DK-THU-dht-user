import axiosInstance from '~/apis/axiosConfig';

export const getAllCategory = async () => {
    const response = await axiosInstance.get(`/ecommerce/categories`);    
    return response.data.data;
};
