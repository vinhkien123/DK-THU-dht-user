import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { API_CONFIG } from '~/configs/apiConfig';
import { currencyFormat } from '~/utils/currencyFormat';
import { parseImages } from '~/utils/parseImages';
import { updateDiscount } from '~/utils/updateDiscount';

const ProductItem = ({ props, noTitle }) => {
    const navigate = useNavigate();
    const [img2, setImg2] = useState(false);

    const handleClick = () => {
        navigate(`/product/${props.search_text}/${props.id}`);
    };

    return (
        <div
            className="product-item motion"
            onClick={handleClick}
            onMouseEnter={() => setImg2(true)}
            onMouseLeave={() => setImg2(false)}
        >
            {!noTitle && (
                <div className={`banner-sold-out ${props.stock > 0 ? 'green' : 'red'}`}>
                    {props.stock > 0 ? <p>Còn hàng</p> : <p>Hết hàng</p>}
                </div>
            )}
            <div className="img-div" style={{ flex: 1 }}>
                <img
                    src={`${API_CONFIG.IMAGE_URL}/${parseImages(props.imgs)[0]}`}
                    alt=""
                    // style={{ width: '100%', height: '250px', objectFit: 'cover' }}
                    className={`img ${parseImages(props.imgs)[1] && (!img2 ? '' : 'hidden')}`}
                />
                <img
                    src={`${API_CONFIG.IMAGE_URL}/${parseImages(props.imgs)[1] && parseImages(props.imgs)[1]}`}
                    alt=""
                    // style={{ width: '100%', height: '250px', objectFit: 'cover' }}
                    className={`img abso ${img2 && parseImages(props.imgs)[1] ? '' : 'hidden'}`}
                />
            </div>
            {props.discount_price !== null && !noTitle && (
                <div className="banner-dis">
                    <b>-{updateDiscount(props.price, props.discount_price)}%</b>
                </div>
            )}
            <b className="mt-2" style={{ fontSize: '0.9rem', color: 'var(--primary)' }}>
                {props.category_name.toUpperCase()}
            </b>
            <div style={{ flex: 1, fontSize: '1.1rem' }} className="name-product">
                <p>{props.name}</p>
            </div>
            {!noTitle && (
                <div
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        marginTop: '10px',
                        justifyContent: 'space-between',
                        gap: '20px',
                    }}
                >
                    <p className="price" style={{ fontSize: '1.1rem' }}>
                        {currencyFormat(props.discount_price === null ? props.price : props.discount_price)}
                    </p>
                    {props.discount_price !== null && (
                        <span style={{ textDecoration: 'line-through' }}>{currencyFormat(props.price)}</span>
                    )}
                </div>
            )}
        </div>
    );
};

export default ProductItem;
