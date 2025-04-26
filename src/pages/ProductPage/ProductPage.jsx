import { faCreditCard, faHeadset } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useQuery } from '@tanstack/react-query';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate, useParams } from 'react-router-dom';
import Comment from '~/components/Comment/Comment';
import CounterButton from '~/components/CounterButton/CounterButton';
import Loading from '~/components/Loading/Loading';
import ProductHeader from '~/components/ProductHeader/ProductHeader';
import ProductInformation from '~/components/ProductInformation/ProductInformation';
import Viewed from '~/components/Viewed/Viewed';
import { API_CONFIG } from '~/configs/apiConfig';
import { getProductDetail, getProductsByCategory } from '~/services/ProductService';
import { addToViewed } from '~/store/slices/ViewedSlices';
import { currencyFormat } from '~/utils/currencyFormat';
import { parseImages } from '~/utils/parseImages';

const ProductPage = () => {
    const [isVisible, setIsVisible] = useState(false);
    const [count, setCount] = useState(1);
    const [product, setProduct] = useState(null);
    // const [sticky, setSticky] = useState(false);
    const { id } = useParams();
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const viewedItems = useSelector((state) => state.viewed.viewedItems);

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
            const data = await getProductDetail(id);
            setProduct(data);
            setCount(1);
        };
        fetch();
    }, [id]);

    const handleCount = (value) => {
        console.log(value);
        setCount(value);
    };

    const { data: products } = useQuery({
        queryKey: ['productsByCategory'],
        queryFn: () => getProductsByCategory(4, 1, product.category_id),
    });

    const handleBuy = () => {
        navigate('/checkout', {
            state: {
                id: product.id,
                quantity: count,
                price: product.discount_price ?? product.price,
                img: parseImages(product.imgs)[0],
                name: product.name,
            },
        });
    };

    return product !== null ? (
        <div className="product-detail-div motion">
            <ProductHeader
                product={product}
                count={count}
                onMinus={handleMinus}
                onPlus={handlePlus}
                onCount={(value) => handleCount(value)}
            />
            <div className="product-detail-footer">
                <div>
                    <ProductInformation infomation={product.detail} />
                    <Comment />
                    <Viewed viewedItems={viewedItems.slice(1)} amount={4} />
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
                    <div className="sticky-flex">
                        <div style={{ maxWidth: '300px' }}>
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
                        <div style={{ fontSize: '1.2rem', display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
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
                    </div>
                    <div className="row-button-div" style={{ marginTop: 0 }}>
                        <div className="chat-button button">
                            <div className="icon-button">
                                <FontAwesomeIcon icon={faHeadset} size="lg" />
                                <div
                                    style={{
                                        content: 'none',
                                        height: '100%',
                                        width: '1px',
                                        backgroundColor: 'white',
                                    }}
                                ></div>
                            </div>
                            <div>
                                <p className="text-center">Tư vấn</p>
                            </div>
                        </div>
                        <div className="buy-button button" onClick={handleBuy}>
                            <div className="icon-button">
                                <FontAwesomeIcon icon={faCreditCard} />
                                <div
                                    style={{
                                        content: '',
                                        height: '100%',
                                        width: '0.1px',
                                        backgroundColor: 'white',
                                    }}
                                ></div>
                            </div>
                            <div>
                                <p className="text-center">Mua ngay</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    ) : (
        <Loading />
    );
};

export default ProductPage;
