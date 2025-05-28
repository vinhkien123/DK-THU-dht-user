import axiosInstance from '~/apis/axiosConfig';

export const getProductsByCategory = async (limit, page, categoryId, order, rangeMin, rangeMax) => {
    const response = await axiosInstance.get(
        `/ecommerce/products/byCategory?limit=${limit}&page=${page}&categoryId=${categoryId}&order=${order}&rangeMin=${rangeMin}&rangeMax=${rangeMax}`,
    );
    return response.data.data;
};

export const getProductsBySubCategory = async (limit, page, subCategoryId, order, rangeMin, rangeMax) => {
    const response = await axiosInstance.get(
        `/ecommerce/products/bySubCategory?limit=${limit}&page=${page}&subCategoryId=${subCategoryId}&order=${order}&rangeMin=${rangeMin}&rangeMax=${rangeMax}`,
    );
    return response.data.data;
};

export const getProductDetail = async (id, navigate) => {
    try {
        const response = await axiosInstance.get(`/ecommerce/products/byId?id=${id}`);
        return response.data.data;
    } catch (error) {
        navigate('/404');
        console.log(error);
    }
};

export const search = async (keyword) => {
    const response = await axiosInstance.get(`/ecommerce/search?keyword=${keyword}`);
    return response.data.data;
};

export const getProductFlashsale = async () => {
    const response = await axiosInstance.get(`/ecommerce/products/flashsale`);
    return response.data.data;
};
