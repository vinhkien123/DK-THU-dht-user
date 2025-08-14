import Swal from 'sweetalert2';
import axiosInstance from '~/apis/axiosConfig';
import { removeAllCart } from '~/store/slices/CartSlices';
import { processing } from '~/utils/processing';
import { showToast } from '~/utils/showToast';
import { successToast } from '~/utils/successToast';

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
        successToast('Cập nhật avatar thành công!');
    } catch (error) {
        showToast(error.response.data.message, 'error');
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

export const createOrder = async (data, dispatch) => {
    try {
        processing('Đang xử lý thanh toán...');
        const response = await axiosInstance.post(`/user/createOrder`, data);
        Swal.close();
        successToast('Đặt hàng thành công!');
        dispatch(removeAllCart());

        return response.data.data;
    } catch (error) {
        Swal.close();
        showToast(error.response.data.message, 'error');
        console.log(error);
    }
};

export const getOrders = async (limit, page, status) => {
    try {
        // await new Promise((resolve) => setTimeout(resolve, 5000));
        const response = await axiosInstance.get(`/user/orders?limit=${limit}&page=${page}&status=${status}`);
        return response.data.data;
    } catch (error) {
        // showToast(error.response.data.message, 'error');
        console.log(error);
    }
};

export const transfer = async (data) => {
    try {
        processing('Đang xử lý giao dịch');
        const response = await axiosInstance.post(`/user/transfer`, data);
        Swal.close();
        successToast(response.data.message);
        return response.data.data;
    } catch (error) {
        Swal.close();
        showToast(error.response.data.message, 'error');
        console.log(error);
    }
};

export const transferWallet = async (data) => {
    try {
        processing('Đang xử lý giao dịch');
        const response = await axiosInstance.post(`/user/transferWallet`, data);
        Swal.close();
        successToast(response.data.message);
        return response.data.data;
    } catch (error) {
        Swal.close();
        showToast(error.response.data.message, 'error');
        console.log(error);
    }
};

// export const buyShare = async (data, type, limit, page) => {
//     try {
//         processing('Đang xử lý giao dịch');
//         const response = await axiosInstance.post(`/user/historyData?type=${type}&limit=${limit}&page=${page}`, data);
//         Swal.close();
//         successToast(response.data.message);
//         return response.data.data;
//     } catch (error) {
//         Swal.close();
//         showToast(error.response.data.message, 'error');
//         console.log(error);
//     }
// };

export const buyShare = async (data) => {
    try {
        processing('Đang xử lý giao dịch');
        const response = await axiosInstance.post(`/user/buyShare`, data);
        Swal.close();
        successToast(response.data.message);
        return response.data.data;
    } catch (error) {
        Swal.close();
        showToast(error.response.data.message, 'error');
        console.log(error);
    }
};

export const sharePrice = async () => {
    try {
        const response = await axiosInstance.get(`/ecommerce/sharePrice`);
        return response.data.data;
    } catch (error) {
        console.log(error);
    }
};

export const balanceChangeHistory = async (wallet, limit, page) => {
    try {
        const response = await axiosInstance.get(
            `/user/balanceChangeHistory?wallet=${wallet}&limit=${limit}&page=${page}`,
        );
        return response.data.data;
    } catch (error) {
        showToast(error.response.data.message, 'error');
        console.log(error);
    }
};

export const selfTransfer = async (data) => {
    try {
        processing('Đang xử lý giao dịch');
        const response = await axiosInstance.post(`/user/selfTransfer`, data);
        Swal.close();
        successToast(response.data.message);
        return response.data.data;
    } catch (error) {
        Swal.close();
        showToast(error.response.data.message, 'error');
        console.log(error);
    }
};

export const updateBankInfo = async (data) => {
    try {
        const response = await axiosInstance.post(`/user/updateBankInfo`, data);
        successToast(response.data.message);
        return response.data.data;
    } catch (error) {
        showToast(error.response.data.message, 'error');
        console.log(error);
    }
};

export const sendOTPBank = async () => {
    try {
        const response = await axiosInstance.post(`/user/sendOTPBank`);
        return response.data.data;
    } catch (error) {
        showToast(error.response.data.message, 'error');
        console.log(error);
    }
};

export const claimExtraCashback = async (data) => {
    try {
        processing('Đang xử lý giao dịch');
        const response = await axiosInstance.post(`/user/claimExtraCashback`, data);
        Swal.close();
        successToast(response.data.message);
        return response.data.data;
    } catch (error) {
        Swal.close();
        showToast(error.response.data.message, 'error');
        console.log(error);
    }
};

export const updateKYCInfo = async (formData) => {
    try {
        // processing('Đang xử lý giao dịch');
        const response = await axiosInstance.post(`/user/updateKYCInfo`, formData, {
            headers: {
                'content-type': 'multipart/form-data',
            },
        });
        // Swal.close();
        successToast(response.data.message);
        return response.data.data;
    } catch (error) {
        showToast(error.response.data.message, 'error');
        console.log(error);
    }
};

export const historyData = async (type, limit, page) => {
    try {
        const response = await axiosInstance.get(`/user/historyData?type=${type}&limit=${limit}&page=${page}`);
        return response.data.data;
    } catch (error) {
        showToast(error.response.data.message, 'error');
        console.log(error);
    }
};

export const downline = async () => {
    try {
        // await new Promise((resolve) => setTimeout(resolve, 1000));
        const response = await axiosInstance.get(`/user/downline`);
        return response.data.data;
    } catch (error) {
        showToast(error.response.data.message, 'error');
        console.log(error);
    }
};

export const directF1 = async () => {
    try {
        const response = await axiosInstance.get(`/user/directF1`);
        return response.data.data;
    } catch (error) {
        showToast(error.response.data.message, 'error');
        console.log(error);
    }
};

export const notifications = async (limit, page) => {
    try {
        const response = await axiosInstance.get(`/user/notifications?limit=${limit}&page=${page}`);
        return response.data.data;
    } catch (error) {
        showToast(error.response.data.message, 'error');
        console.log(error);
    }
};

export const readOne = async (notificationId) => {
    try {
        const response = await axiosInstance.post(`/user/notifications/readOne`, notificationId);
        return response.data.data;
    } catch (error) {
        showToast(error.response.data.message, 'error');
        console.log(error);
    }
};

export const readAll = async () => {
    try {
        const response = await axiosInstance.post(`/user/notifications/readAll`);
        return response.data.data;
    } catch (error) {
        showToast(error.response.data.message, 'error');
        console.log(error);
    }
};

export const userCancelWithdraw = async (id) => {
    try {
        const response = await axiosInstance.post(`/user/userCancelWithdraw`, id);
        successToast(response.data.message);
        return response.data.data;
    } catch (error) {
        showToast(error.response.data.message, 'error');
        console.log(error);
    }
};
