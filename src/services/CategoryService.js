import axiosInstance from '~/apis/axiosConfig';

export const getAllCategory = async () => {
    const response = await axiosInstance.get(`/categories`);    
    return response.data.data;
};
