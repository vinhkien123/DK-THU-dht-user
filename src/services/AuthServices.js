import axiosInstance from '~/apis/axiosConfig';
import { loginSuccess } from '~/store/slices/authSlices';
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
        const { id, email, phone, full_name, token, avatar } = response.data.data;
        dispatch(loginSuccess({ id, email, phone, full_name, token, avatar }));
        navigate('/', { replace: true });
    } catch (error) {
        showToast(error.response.data.message, 'error');
        console.log(error);
    }
};

export const profile = async (token) => {
    try {
        const response = await axiosInstance.get(`/user/profile`, {
            headers: { authorization: `Bearer ${token}` },
        });
        return response.data.data;
    } catch (error) {
        console.log(error);
    }
};

export const updateInfo = async (token, info) => {
    try {
        const response = await axiosInstance.post(`/user/updateInfo`, info, {
            headers: { authorization: `Bearer ${token}` },
        });
        successToast('Cập nhật thông tin thành công!');
        return response.data.data;
    } catch (error) {
        showToast(error.response.data.message, 'error');
        console.log(error);
    }
};

export const changePassword = async (token, data) => {
    try {
        const response = await axiosInstance.post(`/user/changePassword`, data, {
            headers: { authorization: `Bearer ${token}` },
        });
        successToast('Đổi mật khẩu thành công!');
        return response.data.data;
    } catch (error) {
        showToast(error.response.data.message, 'error');
        console.log(error);
    }
};
