import axiosInstance from '~/apis/axiosConfig';

export const getAllNews = async (limit, page) => {
    try {
        const response = await axiosInstance.get(`/ecommerce/posts?limit=${limit}&page=${page}`);
        return response.data.data;
    } catch (error) {
        console.log(error);
    }
};

export const getNews = async (id) => {
    try {
        const response = await axiosInstance.get(`/ecommerce/post/id?id=${id}`);
        return response.data.data;
    } catch (error) {
        console.log(error);
    }
};
