import Swal from 'sweetalert2';
import axiosInstance from '~/apis/axiosConfig';
import { showToast } from '~/utils/showToast';

export const getProvinces = async () => {
    try {
        const response = await axiosInstance.get(`/user/provinces`);
        return response.data.data;
    } catch (error) {
        console.log(error);
    }
};

export const getDistricts = async (provinceId) => {
    try {
        const response = await axiosInstance.get(`/user/districts?provinceId=${provinceId}`);
        return response.data.data;
    } catch (error) {
        console.log(error);
    }
};

export const getWards = async (provinceId, districtId) => {
    try {
        const response = await axiosInstance.get(`/user/wards?provinceId=${provinceId}&districtId=${districtId}`);
        return response.data.data;
    } catch (error) {
        console.log(error);
    }
};

export const getAddress = async (provinceId, districtId) => {
    try {
        const response = await axiosInstance.get(`/user/wards?provinceId=${provinceId}&districtId=${districtId}`);
        return response.data.data;
    } catch (error) {
        console.log(error);
    }
};

export const uploadAvatar = async (formData) => {
    try {
        await axiosInstance.post(`/user/uploadAvatar`, formData, {
            headers: {
                'content-type': 'multipart/form-data',
            },
        });
    } catch (error) {
        console.log(error);
    }
};

export const checkCart = async (data) => {
    try {
        const response = await axiosInstance.post(`/user/checkCart`, data);
        return response.data.data;
    } catch (error) {
        console.log(error);
    }
};

export const createOrder = async (data) => {
    try {
        const response = await axiosInstance.post(`/user/createOrder`, data);
        return response.data.data;
    } catch (error) {
        // Swal.close();
        showToast(error.response.data.message, 'error');
        console.log(error);
    }
};

export const getOrders = async (token, limit, page, status) => {
    try {
        const response = await axiosInstance.get(`/user/orders?limit=${limit}&page=${page}&status=${status}`, {
            headers: {
                authorization: `Bearer ${token}`,
            },
        });
        return response.data.data;
    } catch (error) {
        // showToast(error.response.data.message, 'error');
        console.log(error);
    }
};
