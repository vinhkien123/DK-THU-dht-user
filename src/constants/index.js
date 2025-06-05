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
    { label: '0 - 500K', value: { fromPrice: 0, toPrice: 500000 } },
    { label: '500K - 1 triệu', value: { fromPrice: 500000, toPrice: 1000000 } },
    { label: '1 triệu - 5 triệu', value: { fromPrice: 1000000, toPrice: 5000000 } },
    { label: '5 triệu - 10 triệu', value: { fromPrice: 5000000, toPrice: 10000000 } },
    { label: 'Trên 10 triệu', value: { fromPrice: 10000000, toPrice: 9999999999 } },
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
        icon: images.systemtree,
        name: 'Hệ thống',
        link: '/system',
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
    { label: 'Thứ tự mặc định', value: '' },
    { label: 'Thứ tự theo sản phẩm mới nhất', value: 'newest' },
    { label: 'Thứ tự theo sản phẩm cũ nhất', value: 'oldest' },
    { label: 'Thứ tự theo giá: thấp đến cao', value: 'price_asc' },
    { label: 'Thứ tự theo giá: cao xuống thấp', value: 'price_desc' },
    { label: 'Thứ tự theo sản phẩm bán chạy nhất', value: 'best_seller' },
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
    selfTransferPendingCommissionDHT: 'Chuyển điểm hoa hồng chưa nhận',
    shareRevenue: 'Đồng chia doanh số',
};

export const statusTransaction = {
    pending: 'Đang chờ duyệt',
    success: 'Thành công',
    fail: 'Thất bại',
};

export const texts = [
    'Tặng voucher giảm trực tiếp 30.000đ',
    'Tặng máy chạy bộ HTM-509',
    'Tặng 10kg túi hút chân không mặt trơn B1D',
];

export const policy = [
    // {
    //     link: '/news',
    // },
    {
        link: '/warranty-center',
        type: 'trungtambaohanh',
    },
    // {
    //     link: '/installment-consultation',
    //     type: ''
    // },
    {
        link: '/regulatory-policy',
        type: 'chinhsachquydinh',
    },
    {
        link: '/privacy-policy',
        type: 'chinhsachbaomat',
    },
    {
        link: '/delivery-policy',
        type: 'chinhsachgiaohang',
    },
    {
        link: '/warranty-policy',
        type: 'chinhsachbaohanh',
    },
    {
        link: '/return policy',
        type: 'chinhsachdoitrahang',
    },
    {
        link: '/ordering-instructions',
        type: 'huongdandathang',
    },
    {
        link: '/payment-delivery',
        type: 'thanhtoanvagiaohang',
    },
];
