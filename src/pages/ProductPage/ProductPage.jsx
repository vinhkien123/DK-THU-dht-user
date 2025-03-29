import React, { useState } from 'react';
// import { useParams } from 'react-router-dom';
import { products } from '../../constants';
import { Rating } from 'react-simple-star-rating';
import CounterButton from '~/components/CounterButton/CounterButton';
import { faAnglesRight, faCartShopping, faCreditCard, faHeadset, faPhone } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { LiaShippingFastSolid } from 'react-icons/lia';
import { TfiArrowCircleRight } from 'react-icons/tfi';
import Comment from '~/components/Comment/Comment';
import { useDispatch } from 'react-redux';
import { addToCart } from '~/store/slices/CartSlices';
import { currencyFormat } from '~/utils/currencyFormat';
import { updatePrice } from '~/utils/updatePrice';

const ProductPage = () => {
    const [count, setCount] = useState(1);
    const [contactInfo, setContactInfo] = useState(false);
    const dispatch = useDispatch();

    const handleMinus = () => {
        count > 1 && setCount((pre) => pre - 1);
        // console.log(count);
    };

    const handlePlus = () => {
        setCount((pre) => pre + 1);
        // console.log(count);
    };

    // const { slug } = useParams();
    const product = products[0];

    const handleAddCart = () => {
        dispatch(
            addToCart({
                item: product,
                quantity: count,
                totalPrice: updatePrice(product.price, product.discount) * count,
            }),
        );
    };

    return (
        <div className="mt-4">
            <div className="product-main">
                <div className="image-grid">
                    <img
                        src={product.img[0]}
                        alt=""
                        style={{ width: '90%', height: 'auto', objectFit: 'contain', margin: 'auto' }}
                    />
                    <div className="list-image">
                        {product.img.map((item, index) => (
                            <img
                                key={index}
                                src={item}
                                alt=""
                                style={{ width: '100px', height: 'auto', objectFit: 'cover' }}
                            />
                        ))}
                    </div>
                </div>
                <div className="general-info">
                    <h5 style={{ fontWeight: 'bold' }}>{product.name}</h5>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginTop: '10px' }}>
                        <Rating initialValue={0} size={20} readonly allowFraction />
                        <span>(Chưa có đánh giá nào)</span>
                    </div>
                    <p className="mt-3">
                        Danh mục:
                        <span className="ms-2" style={{ color: 'rgb(54, 158, 243)', cursor: 'pointer' }}>
                            {product.type}
                        </span>
                    </p>
                    <hr />
                    <div className="mt-3 d-flex">
                        <p>Thẻ:</p>
                        <p
                            className="ms-2"
                            style={{ color: 'rgb(54, 158, 243)', cursor: 'pointer', textAlign: 'justify' }}
                        >
                            annaderita, colagentuoi, collagen, collagennhat, exodanguong, exosome, exosomedanguong,
                            hazalbeauty, lamdep, myphamngoai, nhatban, thucphamchucnang, tpcn, xuhuong
                        </p>
                    </div>
                    <hr />
                    <p className="mt-3">
                        Thương hiệu:
                        <span className="ms-2" style={{ color: 'rgb(54, 158, 243)', cursor: 'pointer' }}>
                            {product.type}
                        </span>
                    </p>
                    <hr />
                    <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
                        <h3 style={{ color: 'rgb(247, 47, 47)' }}>
                            {currencyFormat(updatePrice(product.price, product.discount))}
                        </h3>
                        {product.discount && product.discount > 0 && (
                            <span>
                                <b style={{ textDecoration: 'line-through', fontSize: '1.1rem', marginRight: '20px' }}>
                                    {currencyFormat(product.price)}
                                </b>
                                <span>-{product.discount}%</span>
                            </span>
                        )}
                    </div>
                    <div className="mt-4" style={{ fontSize: '1.2rem' }}>
                        <span>Trạng thái:</span>
                        <span style={{ marginLeft: '20px', color: 'rgb(247, 47, 47)' }}>Còn hàng</span>
                    </div>
                    <div
                        className="mt-4"
                        style={{ fontSize: '1.2rem', display: 'flex', gap: '20px', flexWrap: 'wrap' }}
                    >
                        <span>Chọn số lượng:</span>
                        <div>
                            <CounterButton count={count} onMinus={handleMinus} onPlus={handlePlus} />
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
                                Mua sản phẩm này bạn sẽ được giao hàng miễn phí trong nội thành Hà Nội và nội thành TP.
                                Hồ Chí Minh.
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
                    <div className={`info-div ${contactInfo ? 'more-div' : 'no-more-div'}`}>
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
                        <div className="mt-3">
                            <p>
                                Mua sản phẩm này bạn sẽ được giao hàng miễn phí trong nội thành Hà Nội và nội thành TP.
                                Hồ Chí Minh.
                            </p>
                            <p>
                                Mua sản phẩm này bạn sẽ được giao hàng miễn phí trong nội thành Hà Nội và nội thành TP.
                                Hồ Chí Minh.
                            </p>
                        </div>
                    </div>
                </div>
                <div className="useful-info">
                    <h5>Thông tin hữu ích</h5>
                </div>
            </div>
            <Comment />
        </div>
    );
};

export default ProductPage;
