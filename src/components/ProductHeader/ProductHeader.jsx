import React, { useState } from 'react';
import { Rating } from 'react-simple-star-rating';
import CounterButton from '~/components/CounterButton/CounterButton';
import { faAnglesRight, faCartShopping, faCreditCard, faHeadset, faPhone } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { LiaShippingFastSolid } from 'react-icons/lia';
import { TfiArrowCircleRight } from 'react-icons/tfi';
import { useDispatch } from 'react-redux';
import { addToCart } from '~/store/slices/CartSlices';
import { currencyFormat } from '~/utils/currencyFormat';
import images from '~/assets/images';
import { Link } from 'react-router-dom';
import { parseImages } from '~/utils/parseImages';
import { API_CONFIG } from '~/configs/apiConfig';
import { updateDiscount } from '~/utils/updateDiscount';
import { successToast } from '~/utils/successToast';
import 'react-inner-image-zoom/lib/styles.min.css';
import InnerImageZoom from 'react-inner-image-zoom';
import Carousel from 'react-multi-carousel';
import 'react-multi-carousel/lib/styles.css';
import ModalImage from 'react-modal-image';
import { responsive } from '~/utils/responsive';
import AliceCarousel from 'react-alice-carousel';
import 'react-alice-carousel/lib/alice-carousel.css';
import { Swiper, SwiperSlide } from 'swiper/react';
import { A11y, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';

const ProductHeader = ({ product, count, onMinus, onPlus, onCount }) => {
    const [contactInfo, setContactInfo] = useState(false);
    const dispatch = useDispatch();
    const [selectImg, setSelectImg] = useState(null);
    const [indexImg, setIndexImg] = useState(0);
    // console.log(selectImg);

    const handleAddCart = () => {
        dispatch(
            addToCart({
                id: product.id,
                img: parseImages(product.imgs)[0],
                name: product.name,
                quantity: count,
                search_text: product.search_text,
                price: product.discount_price ?? product.price,
            }),
        );
        successToast('Sản phẩm đã được thêm vào giỏ hàng');
    };

    const slideTo = (index) => {
        selectImg.slideTo(index, 0);
        setIndexImg(index);
    };

    // const imgs = parseImages(product.imgs);

    return (
        <div className="product-main common-div">
            {/* <ModalImage
                    small={`${API_CONFIG.IMAGE_URL}/${
                        ['image-1743488428838.jpeg', 'image-1743238240723.png'][selectImg]
                        }`}
                        large={`${API_CONFIG.IMAGE_URL}/${
                        ['image-1743488428838.jpeg', 'image-1743238240723.png'][selectImg]
                        }`}
                    alt=""
                    /> */}
            <div className="d-flex justify-content-center product-main-1">
                <div className="image-grid">
                    <div className="img-zoom">
                        {/* <InnerImageZoom
                        src="/path/to/image-1.jpg"
                        zoomSrc="/path/to/zoom-image-1.jpg"
                        fullscreenOnMobile={true}
                        > */}
                        <Swiper
                            onActiveIndexChange={({ realIndex }) => {
                                setIndexImg(realIndex);
                            }}
                            onSwiper={setSelectImg}
                            modules={[A11y, Navigation]}
                            navigation={true}
                        >
                            {parseImages(product.imgs).map((item, index) => (
                                <SwiperSlide key={index}>
                                    <InnerImageZoom
                                        src={`${API_CONFIG.IMAGE_URL}/${item}`}
                                        zoomSrc={`${API_CONFIG.IMAGE_URL}/${item}`}
                                        alt=""
                                        fullscreenOnMobile={true}
                                        width={750}
                                        height={500}
                                        style={{
                                            width: '100%',
                                            height: '100%',
                                            objectFit: 'contain',
                                            display: 'block',
                                        }}
                                    />
                                </SwiperSlide>
                            ))}
                        </Swiper>
                        {/* <InnerImageZoom
                            src={`${API_CONFIG.IMAGE_URL}/${parseImages(product.imgs)[selectImg]}`}
                            alt=""
                            fullscreenOnMobile={true}
                            width={750}
                            height={500}
                            style={{
                                width: '100%',
                                height: '100%',
                                objectFit: 'contain',
                                display: 'block',
                            }}
                        /> */}
                    </div>
                    <div className="list-image">
                        <Carousel
                            responsive={responsive(4, 5, 3)}
                            swipeable={true}
                            draggable={true}
                            infinite={false}
                            className="list-1"
                        >
                            {/* <div className='list-1'> */}
                            {parseImages(product.imgs).map((item, index) => (
                                <div className="img-div carousel" onClick={() => slideTo(index)}>
                                    <img
                                        key={index}
                                        src={`${API_CONFIG.IMAGE_URL}/${item}`}
                                        alt=""
                                        className="item-img"
                                    />
                                    {indexImg !== index && <div className="overlay"></div>}
                                </div>
                            ))}
                            {/* </div> */}
                        </Carousel>
                    </div>
                </div>
            </div>
            <div className="general-info">
                <p style={{ fontWeight: 'bold', fontSize: '1.5rem' }}>{product.name}</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginTop: '10px' }}>
                    <Rating initialValue={product.rating} size={20} readonly allowFraction />
                    <span>({product.total_rate > 0 ? `${product.total_rate} đánh giá` : 'Chưa có đánh giá nào'})</span>
                </div>
                <p className="mt-3">
                    Danh mục:
                    <span className="ms-2" style={{ color: 'var(--blue-primary)', cursor: 'pointer' }}>
                        {product.category_name} {product.sub_category_name && `, ${product.sub_category_name}`}
                    </span>
                </p>
                <hr />
                <div className="mt-3 d-flex">
                    <p>Thẻ:</p>
                    <p
                        className="ms-2"
                        style={{ color: 'var(--blue-primary)', cursor: 'pointer', textAlign: 'justify' }}
                    >
                        annaderita, colagentuoi, collagen, collagennhat, exodanguong, exosome, exosomedanguong,
                        hazalbeauty, lamdep, myphamngoai, nhatban, thucphamchucnang, tpcn, xuhuong
                    </p>
                </div>
                <hr />
                <p className="mt-3">
                    Thương hiệu:
                    <span className="ms-2" style={{ color: 'var(--blue-primary)', cursor: 'pointer' }}>
                        {product.brand}
                    </span>
                </p>
                <hr />
                <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
                    <h3 style={{ color: 'rgb(247, 47, 47)' }}>
                        {currencyFormat(product.discount_price ?? product.price)}
                    </h3>
                    {product.discount_price !== null && (
                        <span>
                            <b style={{ textDecoration: 'line-through', fontSize: '1.1rem', marginRight: '20px' }}>
                                {currencyFormat(product.price)}
                            </b>
                            <span>-{updateDiscount(product.price, product.discount_price)}%</span>
                        </span>
                    )}
                </div>
                <div className="mt-4" style={{ fontSize: '1.2rem' }}>
                    <span>Trạng thái:</span>
                    <span style={{ marginLeft: '20px', color: 'rgb(247, 47, 47)' }}>
                        {product.stock > 0 ? `Còn ${product.stock} sản phẩm có sẵn` : 'Hết hàng'}
                    </span>
                </div>
                <div className="mt-4" style={{ fontSize: '1.2rem', display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
                    <span>Chọn số lượng:</span>
                    <div>
                        <CounterButton count={count} onMinus={onMinus} onPlus={onPlus} onCount={onCount} />
                    </div>
                    <div className="add-cart-button" onClick={handleAddCart}>
                        <FontAwesomeIcon icon={faCartShopping} size="lg" color="rgb(17, 166, 189)" />
                        <p>Thêm vào giỏ</p>
                    </div>
                </div>
                <div className="row-button-div">
                    <div className="chat-button button">
                        <div className="icon-button">
                            <FontAwesomeIcon icon={faHeadset} size="lg" />
                            <div
                                style={{ content: '', height: '100%', width: '0.1px', backgroundColor: 'white' }}
                            ></div>
                        </div>
                        <div>
                            <p className="text-center">Tư vấn</p>
                            <p className="text-center" style={{ fontSize: '0.7rem' }}>
                                Chúng tôi sẽ gọi lại cho bạn
                            </p>
                        </div>
                    </div>
                    <div className="buy-button button">
                        <div className="icon-button">
                            <FontAwesomeIcon icon={faCreditCard} />
                            <div
                                style={{ content: '', height: '100%', width: '0.1px', backgroundColor: 'white' }}
                            ></div>
                        </div>
                        <div>
                            <p className="text-center">Mua ngay</p>
                            <p className="text-center" style={{ fontSize: '0.7rem' }}>
                                Giao hàng tận nơi trên toàn quốc
                            </p>
                        </div>
                    </div>
                </div>

                <div
                    style={{
                        border: '1px solid rgb(168, 168, 168)',
                        padding: '10px',
                        borderRadius: '2px',
                        marginTop: '20px',
                    }}
                >
                    <div
                        style={{
                            display: 'flex',
                            gap: '10px',
                        }}
                    >
                        <LiaShippingFastSolid size={30} color="rgb(250, 55, 55)" />
                        <p>
                            Mua sản phẩm này bạn sẽ được giao hàng miễn phí trong nội thành Hà Nội và nội thành TP. Hồ
                            Chí Minh.
                        </p>
                    </div>
                    <div
                        style={{
                            color: 'rgb(12, 116, 185)',
                            display: 'flex',
                            justifyContent: 'flex-end',
                            alignItems: 'center',
                            gap: '3px',
                        }}
                    >
                        <p className="text-end">Xem thêm</p>
                        <FontAwesomeIcon icon={faAnglesRight} size="sm" />
                    </div>
                </div>
                <div
                    style={{
                        border: '1px solid rgb(168, 168, 168)',
                        padding: '10px',
                        borderRadius: '2px 2px 0 0',
                        marginTop: '20px',
                    }}
                >
                    <p className="text-center">
                        Sakimart - Trên 16 năm Uy tín cung cấp Dịch vụ Bán hàng & Thu tiền tại nhà toàn quốc
                    </p>
                </div>
                <div className="info-div">
                    <div
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                        }}
                    >
                        <FontAwesomeIcon icon={faPhone} />
                        <p>Hotline</p>
                    </div>
                    <div
                        onClick={() => {
                            console.log(contactInfo);
                            setContactInfo((pre) => !pre);
                        }}
                        style={{
                            display: 'flex',
                            gap: '5px',
                            justifyContent: 'center',
                            cursor: 'pointer',
                            color: 'rgb(12, 116, 185)',
                        }}
                    >
                        <p>Xem thêm chi tiết</p>
                        <TfiArrowCircleRight
                            size={20}
                            className={`arrow-cicle-icon ${contactInfo ? 'more' : 'no-more'}`}
                        />
                    </div>
                    <div className={`mt-1 text ${contactInfo ? 'more-div' : ''}`}>
                        <p>
                            Mua sản phẩm này bạn sẽ được giao hàng miễn phí trong nội thành Hà Nội và nội thành TP. Hồ
                            Chí Minh.
                        </p>
                        <p>
                            Mua sản phẩm này bạn sẽ được giao hàng miễn phí trong nội thành Hà Nội và nội thành TP. Hồ
                            Chí Minh.
                        </p>
                    </div>
                </div>
            </div>
            <div className="useful-info">
                <h5 className="mb-4">Thông tin hữu ích</h5>
                <Link className="link-no-underline d-flex gap-2">
                    <img src={images.tools} alt="" className="icon" />
                    <p>Trung tâm bảo hành</p>
                </Link>
                <hr />
                <Link className="link-no-underline d-flex gap-2">
                    <img src={images.shipping} alt="" className="icon" />
                    <p>Trung tâm giao hàng</p>
                </Link>
                <hr />
                <Link className="link-no-underline d-flex gap-2">
                    <img src={images.uytin} alt="" className="icon" />
                    <p>Hướng dẫn thanh toán</p>
                </Link>
                <hr />
                <b>Chat với Sakimart</b>
                <Link className="link-no-underline d-flex gap-2 ms-2 mt-3">
                    <img src={images.mess} style={{ height: '20px', width: 'auto' }} alt="" />
                    <p>sakimart.vn</p>
                </Link>
                <Link className="link-no-underline d-flex gap-2 ms-2 mt-3">
                    <img src={images.zalo2} style={{ height: '20px', width: 'auto' }} alt="" />
                    <p>Chat Zalo</p>
                </Link>
            </div>
        </div>
    );
};

export default ProductHeader;
