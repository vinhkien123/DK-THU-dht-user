import Swal from 'sweetalert2';

export const alert = (text) => {
    Swal.fire({
        title: text,
        showCancelButton: true,
        confirmButtonText: 'Đồng ý',
        cancelButtonText: 'Đóng',
    }).then((result) => {
        if (result.isConfirmed) {
            Swal.fire('Saved!', '', 'success');
        }
    });
};
