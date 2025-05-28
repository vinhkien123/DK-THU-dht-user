import { faCartShopping, faCreditCard, faHeadset } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useQuery } from '@tanstack/react-query';
import { Modal } from 'antd';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate, useParams } from 'react-router-dom';
import Comment from '~/components/Comment/Comment';
import CounterButton from '~/components/CounterButton/CounterButton';
import Loading from '~/components/Loading/Loading';
import ProductHeader from '~/components/ProductHeader/ProductHeader';
import ProductInformation from '~/components/ProductInformation/ProductInformation';
import Viewed from '~/components/Viewed/Viewed';
import VoucherItem from '~/components/VoucherItem/VoucherItem';
import { API_CONFIG } from '~/configs/apiConfig';
import { getProductDetail, getProductsByCategory } from '~/services/ProductService';
import { addToCart } from '~/store/slices/CartSlices';
import { addToViewed } from '~/store/slices/ViewedSlices';
import { currencyFormat } from '~/utils/currencyFormat';
import { parseImages } from '~/utils/parseImages';
import { showToast } from '~/utils/showToast';
import { successToast } from '~/utils/successToast';

const ProductPage = () => {
    const [isVisible, setIsVisible] = useState(false);
    const [count, setCount] = useState(1);
    const [product, setProduct] = useState(null);
    // const [sticky, setSticky] = useState(false);
    const { id } = useParams();
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const viewedItems = useSelector((state) => state.viewed.viewedItems);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [type, setType] = useState();

    const showModal = (value) => {
        setType(value);
        setIsModalOpen(true);
    };

    const handleOk = () => {
        setIsModalOpen(false);
        if (product.stock === 0 || count > product.stock) {
            showToast('Không đủ số lượng tồn kho', 'error');
        } else {
            if (type === 'cart') {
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
            } else {
                navigate('/checkout', {
                    state: {
                        id: product.id,
                        quantity: count,
                        price: product.discount_price ?? product.price,
                        img: parseImages(product.imgs)[0],
                        name: product.name,
                    },
                });
            }
        }
    };

    const handleCancel = () => {
        setIsModalOpen(false);
    };
    const handleMinus = () => {
        count > 1 && setCount((pre) => pre - 1);
    };

    const handlePlus = () => {
        setCount((pre) => pre + 1);
    };

    useEffect(() => {
        product !== null && dispatch(addToViewed(product));
    }, [dispatch, product]);

    useEffect(() => {
        const toggleVisibility = () => {
            setIsVisible(window.scrollY > 350);
        };

        window.addEventListener('scroll', toggleVisibility);
        return () => window.removeEventListener('scroll', toggleVisibility);
    }, []);

    useEffect(() => {
        const fetch = async () => {
            const data = await getProductDetail(id, navigate);
            setProduct(data);
            setCount(1);
        };
        fetch();
    }, [id, navigate]);

    const handleCount = (value) => {
        console.log(value);
        setCount(value);
    };

    const { data: products } = useQuery({
        queryKey: ['productsByCategory'],
        queryFn: () => getProductsByCategory(4, 1, product.category_id),
    });

    return product !== null ? (
        <>
            <div className="product-detail-div motion">
                <ProductHeader
                    product={product}
                    count={count}
                    onMinus={handleMinus}
                    onPlus={handlePlus}
                    onCount={(value) => handleCount(value)}
                />
                {/* <div className="mt-3 voucher-div">
                    <div className="d-flex gap-3 align-items-center justify-content-center mt-2">
                        <div className="crossbar"></div>
                        <h5>MÃ GIẢM ƯU ĐÃI</h5>
                        <div className="crossbar"></div>
                    </div>
                    <div className="list-voucher">
                        <VoucherItem />
                        <VoucherItem />
                        <VoucherItem />
                    </div>
                </div> */}
                <div className="product-detail-footer">
                    <div>
                        <ProductInformation infomation={product.detail} />
                        <Comment />
                        {viewedItems.slice(1).length > 0 && <Viewed viewedItems={viewedItems.slice(1)} amount={4} />}
                    </div>
                    <div className={`common-div care-div`} id="sticky-element">
                        <h5>Có thể bạn quan tâm</h5>
                        {products?.array.map((item) => (
                            <Link
                                to={`/product/${item.slug}/${item.id}`}
                                className="d-flex gap-2 mt-3 text-decoration-none"
                            >
                                <img
                                    src={`${API_CONFIG.IMAGE_URL}/${parseImages(item.imgs)[0]}`}
                                    style={{ width: '100px', height: '100px', objectFit: 'cover' }}
                                    alt=""
                                />
                                <div>
                                    <h6 className="text-black">{item.name.toUpperCase()}</h6>
                                    <div className="d-flex gap-2">
                                        <p className="price">{currencyFormat(item.discount_price ?? item.price)}</p>
                                        {item.discount_price !== null && (
                                            <p className="text-decoration-line-through">{currencyFormat(item.price)}</p>
                                        )}
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
                <div className={`sticky-product ${isVisible ? 'show' : ''}`}>
                    <div className="wide grid sticky-div">
                        {/* <div className="sticky-flex">
                            <div style={{ maxWidth: '300px' }} className="name-sticky">
                                <h5 className="title-name">{product.name}</h5>
                                <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                                    <h5 style={{ color: 'rgb(247, 47, 47)' }}>
                                        {currencyFormat(
                                            product.discount_price === null ? product.price : product.discount_price,
                                        )}
                                    </h5>
                                    {product.discount_price !== null && (
                                        <p style={{ textDecoration: 'line-through', fontSize: '1.1rem' }}>
                                            {currencyFormat(product.price)}
                                        </p>
                                    )}
                                </div>
                            </div>
                            {product.stock > 0 ? (
                                <div className="div-counter-button">
                                    <span>Chọn số lượng:</span>
                                    <div>
                                        <CounterButton
                                            count={count}
                                            onMinus={handleMinus}
                                            onPlus={handlePlus}
                                            onCount={(value) => handleCount(value)}
                                        />
                                    </div>
                                </div>
                            ) : (
                                <div>
                                    <p
                                        style={{
                                            color: 'white',
                                            borderRadius: '5px',
                                        }}
                                        className={`banner-sold-out ${product.stock > 0 ? 'green' : 'red'}`}
                                    >
                                        Hết hàng
                                    </p>
                                </div>
                            )}
                        </div> */}
                        <div className="row-button-div" style={{ marginTop: 0 }}>
                            <div className="chat-button button">
                                <div className="icon-button icon1">
                                    <FontAwesomeIcon icon={faHeadset} size="lg" />
                                </div>
                                <div>
                                    <p className="text-center">Tư vấn</p>
                                </div>
                            </div>
                            <div className="chat-button button" onClick={() => showModal('cart')}>
                                <div className="icon-button icon1">
                                    <FontAwesomeIcon icon={faCartShopping} size="lg" />
                                </div>
                                <div>
                                    <p className="text-center">Thêm giỏ hàng</p>
                                </div>
                            </div>
                            <div className="buy-button button" onClick={() => showModal('buy')}>
                                <div className="icon-button icon1">
                                    <FontAwesomeIcon icon={faCreditCard} size="lg" />
                                </div>
                                <div>
                                    <p className="text-center">Mua ngay</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <Modal
                title={product.name}
                okText={type === 'cart' ? 'Thêm vào giỏ' : 'Mua ngay'}
                centered
                open={isModalOpen}
                width={400}
                onOk={handleOk}
                onCancel={handleCancel}
                cancelText="Đóng"
            >
                <div className="mt-3">
                    <div className="d-flex gap-3">
                        <img
                            src={`${API_CONFIG.IMAGE_URL}/${parseImages(product.imgs)[0]}`}
                            style={{ height: '100px', width: '90px', objectFit: 'cover', borderRadius: '5px' }}
                            alt=""
                        />
                        <div>
                            <h5 style={{ color: 'rgb(247, 47, 47)' }}>
                                {currencyFormat(
                                    product.discount_price === null ? product.price : product.discount_price,
                                )}
                            </h5>
                            {product.discount_price !== null && (
                                <p style={{ textDecoration: 'line-through', fontSize: '1.1rem' }}>
                                    {currencyFormat(product.price)}
                                </p>
                            )}
                        </div>
                    </div>
                    {product.stock > 0 ? (
                        <div className="d-flex justify-content-between mt-4">
                            <span>Chọn số lượng:</span>
                            <div>
                                <CounterButton
                                    count={count}
                                    onMinus={handleMinus}
                                    onPlus={handlePlus}
                                    onCount={(value) => handleCount(value)}
                                />
                            </div>
                        </div>
                    ) : (
                        <div className="mt-4">
                            <p
                                style={{
                                    color: 'white',
                                    borderRadius: '5px',
                                }}
                                className={`banner-sold-out ${product.stock > 0 ? 'green' : 'red'}`}
                            >
                                Hết hàng
                            </p>
                        </div>
                    )}
                </div>
            </Modal>
        </>
    ) : (
        <Loading />
    );
};

export default ProductPage;
