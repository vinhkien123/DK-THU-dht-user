import axiosInstance from '~/apis/axiosConfig';

export const getAllCategory = async () => {
    try {
        const response = await axiosInstance.get(`/ecommerce/categories`);
        // console.log(response.data.data);

        return response.data.data;
    } catch (error) {
        console.log(error);
    }
};
