import axiosInstance from '~/apis/axiosConfig';
import { loginToken } from '~/store/slices/authSlices';
import { showToast } from '~/utils/showToast';
import { successToast } from '~/utils/successToast';

export const register = async (user, navigate) => {
    try {
        const response = await axiosInstance.post(`/user/signup`, user);
        successToast(response.data.message);
        navigate('/sign-in', { replace: true });
    } catch (error) {
        showToast(error.response.data.message, 'error');
        console.log(error);
    }
};

export const login = async (user, dispatch, navigate) => {
    try {
        const response = await axiosInstance.post(`/user/login`, user);
        dispatch(loginToken(response.data.data.token));
        navigate('/', { replace: true });
    } catch (error) {
        showToast(error.response.data.message, 'error');
        console.log(error);
    }
};

export const profile = async () => {
    try {
        // await new Promise((resolve) => setTimeout(resolve, 7000));

        const response = await axiosInstance.get(`/user/profile`);
        return response.data.data;
    } catch (error) {
        console.log(error);
    }
};

export const clearConfetti = async () => {
    try {
        const response = await axiosInstance.post(`/user/clearConfetti`);
        return response.data.data;
    } catch (error) {
        console.log(error);
    }
};

export const updateInfo = async (info) => {
    try {
        const response = await axiosInstance.post(`/user/updateInfo`, info);
        successToast('Cập nhật thông tin thành công!');
        return response.data.data;
    } catch (error) {
        showToast(error.response.data.message, 'error');
        console.log(error);
    }
};

export const changePassword = async (data) => {
    try {
        const response = await axiosInstance.post(`/user/changePassword`, data);
        successToast('Đổi mật khẩu thành công!');
        return response.data.data;
    } catch (error) {
        showToast(error.response.data.message, 'error');
        console.log(error);
    }
};
