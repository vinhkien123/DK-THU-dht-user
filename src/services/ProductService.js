import axiosInstance from '~/apis/axiosConfig';

export const getProductsByCategory = async (limit, page, categoryId) => {
    const response = await axiosInstance.get(
        `/ecommerce/products/byCategory?limit=${limit}&page=${page}&categoryId=${categoryId}`,
    );
    return response.data.data.array;
};

export const getProductDetail = async (id) => {
    const response = await axiosInstance.get(`/ecommerce/products/byId?id=${id}`);
    return response.data.data;
};

export const search = async (keyword) => {
    const response = await axiosInstance.get(`/ecommerce/search?keyword=${keyword}`);
    return response.data.data;
};

export const getProductFlashsale = async () => {
    const response = await axiosInstance.get(`/ecommerce/products/flashsale`);
    return response.data.data;
};