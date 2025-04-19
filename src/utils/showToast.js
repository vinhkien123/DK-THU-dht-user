import { toast } from 'react-toastify';

export const showToast = (message, type, time = 2000) => {
    toast(message, {
        position: 'top-center',
        autoClose: time,
        type: type,
        hideProgressBar: true,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: 'light',
    });
};
