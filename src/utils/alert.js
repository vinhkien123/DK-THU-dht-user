import Swal from 'sweetalert2';

export const alert = (text) => {
    return Swal.fire({
        title: text,
        showCancelButton: true,
        confirmButtonText: 'Đồng ý',
        cancelButtonText: 'Đóng',
        confirmButtonColor: 'var(--primary)',
    });
};
