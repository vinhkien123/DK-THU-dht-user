import Swal from 'sweetalert2';

export const processing = (title) => {
    Swal.fire({
        title: title,
        text: 'Vui lòng không tắt trình duyệt.',
        allowOutsideClick: false,
        didOpen: () => {
            Swal.showLoading();
        },
    });
};
