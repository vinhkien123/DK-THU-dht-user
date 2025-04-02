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
        type: 'Điện máy - điện lạnh',
        name: 'TỦ ĐÔNG MÁT ALASKA 2 CÁNH NẮP DỠ FCA-4600N (450 LÍT)',
        price: 6400000,
        imgs: [images.sanpham4, images.sanpham2],
        discount: 7,
        slug: 'tu-dong-mat',
    },
    {
        id: 2,
        type: 'Điện máy - điện lạnh',
        name: 'TỦ ĐÔNG MÁT ALASKA 2 CÁNH NẮP DỠ FCA-4600N (450 LÍT)',
        price: 6400000,
        imgs: [images.sanpham2],
        slug: 'alaka',
    },
    {
        id: 2,
        type: 'Điện máy - điện lạnh',
        name: 'TỦ ĐÔNG MÁT ALASKA 2 CÁNH NẮP DỠ FCA-4600N (450 LÍT)',
        price: 6400000,
        imgs: [images.sanpham2],
        slug: 'alaka',
    },
    {
        id: 2,
        type: 'Điện máy - điện lạnh',
        name: 'TỦ ĐÔNG MÁT ALASKA 2 CÁNH NẮP DỠ FCA-4600N (450 LÍT)',
        price: 6400000,
        imgs: [images.sanpham2],
        slug: 'alaka',
    },
    {
        id: 2,
        type: 'Điện máy - điện lạnh',
        name: 'TỦ ĐÔNG MÁT ALASKA 2 CÁNH NẮP DỠ FCA-4600N (450 LÍT)',
        price: 6400000,
        imgs: [images.sanpham2],
        slug: 'alaka',
    },
    {
        id: 2,
        type: 'Điện máy - điện lạnh',
        name: 'TỦ ĐÔNG MÁT ALASKA 2 CÁNH NẮP DỠ FCA-4600N (450 LÍT)',
        price: 6400000,
        imgs: [images.sanpham2],
        slug: 'alaka',
    },
];

export const responsive = {
    desktop: {
        breakpoint: { max: 3000, min: 1024 },
        items: 5,
        slidesToSlide: 5, // optional, default to 1.
    },
    tablet: {
        breakpoint: { max: 1024, min: 768 },
        items: 3,
        slidesToSlide: 3, // optional, default to 1.
    },
    mobile: {
        breakpoint: { max: 767, min: 464 },
        items: 2,
        slidesToSlide: 1, // optional, default to 1.
    },
};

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
        icon: images.canhan,
        name: 'Thông tin tài khoản',
        link: '/edit-account',
    },
    {
        icon: images.diachi,
        name: 'Địa chỉ',
        link: '/address',
    },
    {
        icon: images.muahang,
        name: 'Lịch sử mua hàng',
        link: '/orders',
    },
    {
        icon: images.daxem,
        name: 'Sản phẩm đã xem',
        link: '/viewed',
    },
    {
        icon: images.magiam,
        name: 'Mã giảm giá',
        link: '/discount',
    },
    {
        icon: images.tracuu,
        name: 'Tra cứu đơn hàng',
        link: '/look-up-orders',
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
