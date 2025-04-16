import images from '../assets/images';

export const listCate = [
    {
        img: images.cate1,
        name: 'Mỹ phẩm & Làm đẹp',
    },
    {
        img: images.cate2,
        name: 'Y tế & Sức khoẻ',
    },
    {
        img: images.cate3,
        name: 'Điện máy - điện lạnh',
    },
    {
        img: images.cate4,
        name: 'Điện máy - điện lạnh',
    },
    {
        img: images.cate5,
        name: 'Đồ gia dụng',
    },
    {
        img: images.cate6,
        name: 'Điện dân dụng',
    },
    {
        img: images.cate7,
        name: 'Công cụ & Dụng cụ',
    },
    {
        img: images.cate8,
        name: 'Thiết bị công nghiệp',
    },
    {
        img: images.cate9,
        name: 'Thiết bị số & Phụ kiện',
    },
    {
        img: images.cate10,
        name: 'Nhà cửa & Đời sống',
    },
    {
        img: images.cate11,
        name: 'Thiết bị văn phòng',
    },
    {
        img: images.cate12,
        name: 'Mẹ và bé',
    },
    {
        img: images.cate13,
        name: 'Phụ kiện ô tô, xe hơi',
    },
    {
        img: images.cate14,
        name: 'Thời trang & Du lịch',
    },
    {
        img: images.cate15,
        name: 'Bách hoá tổng hợp',
    },
];

export const products = [
    {
        id: 1,
        // type: 'Điện máy - điện lạnh',
        name: 'TỦ ĐÔNG MÁT ALASKA 2 CÁNH NẮP DỠ FCA-4600N (450 LÍT)',
        price: 6400000,
        imgs: ['image-1743488428838.jpeg'],
        // discount: 7,
        slug: 'tu-dong-mat',
    },
];

export const priceRange = [
    '1 triệu - 10 triệu',
    '10 triệu - 50 triệu',
    '100 triệu - 500 triệu',
    '200K - 500K',
    '50 triệu - 100 triệu',
    '500 triệu - 1 tỷ',
    '500k - 1 triệu',
];

export const sidebarItem = [
    {
        icon: images.wallet,
        name: 'Ví',
        link: '',
    },
    {
        icon: images.canhan,
        name: 'Thông tin tài khoản',
        link: '/edit-account',
    },
    {
        icon: images.muahang,
        name: 'Lịch sử mua hàng',
        link: '/orders',
    },
    {
        icon: images.lichsusodu,
        name: 'Lịch sử số dư',
        link: '/history-wallet',
    },
    {
        icon: images.lichsugiaodich,
        name: 'Lịch sử giao dịch',
        link: '/history-transaction',
    },
    {
        icon: images.daxem,
        name: 'Sản phẩm đã xem',
        link: '/viewed',
    },
    // {
    //     icon: images.magiam,
    //     name: 'Mã giảm giá',
    //     link: '/discount',
    // },
    // {
    //     icon: images.tracuu,
    //     name: 'Tra cứu đơn hàng',
    //     link: '/look-up-orders',
    // },
    {
        icon: images.pass,
        name: 'Đổi mật khẩu',
        link: '/change-password',
    },
    {
        icon: images.dangxuat,
        name: 'Đăng xuất',
        link: null,
    },
];

export const sortItem = [
    'Thứ tự mặc định',
    'Thứ tự theo mức độ phổ biến',
    'Thứ tự theo điểm đánh giá',
    'Mới nhất',
    'Thứ tự theo giá: thấp đến cao',
    'Thứ tự theo giá: cao xuống thấp',
];

export const statusCart = {
    0: 'not_found',
    1: 'out_of_stock',
    2: 'price_changed',
    3: 'ok',
};

export const statusOrder = {
    pending: 'Đang chờ xử lý',
    success: 'Thành công',
    cancel: 'Đã huỷ',
};

export const typeBalance = {
    deposit: 'Nạp tiền',
    order: 'Đơn hàng',
    cashback: 'Hoàn tiền',
    cash_back: 'Hoàn tiền',
    commission: 'Hoa hồng',
    maxOut: 'Max out',
    pendingCommission: 'Hoa hồng chờ nhận',
    admin_update: 'Admin cập nhật',
    transferPendingCommission: 'Hoa hồng',
    revenue: 'Doanh số hệ thống',
    transferConsuming: 'Chuyển điểm',
    transfer_system: 'Chuyển điểm',
    selfTransferConsumingDHT: 'Chuyển điểm ví tiêu dùng',
    selfTransferConsumingCommission: 'Chuyển điểm ví tiêu dùng',
    selfTransferCommissionDHT: 'Chuyển điểm ví hoa hồng',
    withdraw: 'Yêu cầu rút tiền',
    withdraw_refund: 'Hoàn trả yêu cầu rút tiền',
    extra_cashback: 'Yêu cầu kích hoạt hoàn điểm tiết kiệm',
    extra_cashback_refund: 'Hoàn trả yêu cầu kích hoạt hoàn điểm tiết kiệm',
    pendingCommissionDeduction: 'Trừ hoa hồng hết hạn',
};

export const statusTransaction = {
    pending: 'Đang chờ duyệt',
    success: 'Thành công',
    fail: 'Thất bại',
};
