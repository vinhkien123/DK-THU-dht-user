import { toast } from 'react-toastify';

export const showToast = (message, type) => {
    toast(message, {
        position: 'top-center',
        autoClose: 2000,
        type: type,
        hideProgressBar: true,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: 'light',
    });
};
