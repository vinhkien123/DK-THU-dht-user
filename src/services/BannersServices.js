import axiosInstance from '~/apis/axiosConfig';

export const getBanners = async () => {
    try {
        const response = await axiosInstance.get(`/ecommerce/banners`);
        return response.data.data;
    } catch (error) {
        console.log(error);
    }
};
