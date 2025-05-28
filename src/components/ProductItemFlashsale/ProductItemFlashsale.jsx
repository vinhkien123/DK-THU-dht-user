import React, {  useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { API_CONFIG } from '~/configs/apiConfig';
import { currencyFormat } from '~/utils/currencyFormat';
import { parseImages } from '~/utils/parseImages';
import { updateDiscount } from '~/utils/updateDiscount';

const ProductItemFlashsale = ({ props }) => {
    const navigate = useNavigate();
    const [img2, setImg2] = useState(false);

    // const now = dayjs();
    // const hours = useRef(23 - now.hour());
    // const minutes = useRef(59 - now.minute());
    // const seconds = useRef(59 - now.second());

    // const [countdown, setCountdown] = useState(hours.current * 60 * 60 + minutes.current * 60 + seconds.current);

    // useEffect(() => {
    //     const timer = setInterval(() => {
    //         setCountdown((pre) => pre - 1);
    //     }, 1000);

    //     return () => clearInterval(timer);
    // }, []);

    const handleClick = () => {
        navigate(`/product/${props.search_text}/${props.id}`);
    };

    return (
        <div
            className="product-item flashsale-item"
            onClick={handleClick}
            onMouseEnter={() => setImg2(true)}
            onMouseLeave={() => setImg2(false)}
        >
            <div className={`banner-sold-out ${props.stock > 0 ? 'green' : 'red'}`}>
                {props.stock > 0 ? <p>Còn hàng</p> : <p>Hết hàng</p>}
            </div>
            <div className="img-div" style={{ flex: 1 }}>
                <img
                    src={`${API_CONFIG.IMAGE_URL}/${parseImages(props.imgs)[0]}`}
                    alt=""
                    className={`img ${parseImages(props.imgs)[1] && (!img2 ? '' : 'hidden')}`}
                />
                <img
                    src={`${API_CONFIG.IMAGE_URL}/${parseImages(props.imgs)[1] && parseImages(props.imgs)[1]}`}
                    alt=""
                    className={`img abso ${img2 && parseImages(props.imgs)[1] ? '' : 'hidden'}`}
                />
            </div>
            {props.discount_price !== null && (
                <div className="banner-dis">
                    <b>-{updateDiscount(props.price, props.discount_price)}%</b>
                </div>
            )}
            <p className="mt-2" style={{ fontSize: '0.8rem', color: 'var(--primary)' }}>
                {props.category_name.toUpperCase()}
            </p>
            <b style={{ flex: 1 }} className="text-center name-product">
                {props.name.toUpperCase()}
            </b>
            <p style={{ fontSize: '1.3rem', fontWeight: '800' }} className="price">
                {currencyFormat(props.discount_price === null ? props.price : props.discount_price)}
            </p>
            {props.discount_price !== null && (
                <b style={{ textDecoration: 'line-through' }}>{currencyFormat(props.price)}</b>
            )}
            {/* <div className="time">
                <p>
                    Còn lại: {Math.floor(countdown / 3600)} giờ {Math.floor((countdown % 3600) / 60)} phút{' '}
                    {countdown % 60} giây
                </p>
            </div> */}
        </div>
    );
};

export default ProductItemFlashsale;
86400;
