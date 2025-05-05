import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { API_CONFIG } from '~/configs/apiConfig';
import { currencyFormat } from '~/utils/currencyFormat';
import { parseImages } from '~/utils/parseImages';
import { updateDiscount } from '~/utils/updateDiscount';

const ProductItem = ({ props }) => {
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
            {props.discount_price !== null && (
                <div className="banner-dis">
                    <b>-{updateDiscount(props.price, props.discount_price)}%</b>
                </div>
            )}
            <b className="mt-2" style={{ fontSize: '0.8rem', color: 'var(--primary)' }}>
                {props.category_name.toUpperCase()}
            </b>
            <div style={{ flex: 1 }} className="name-product">
                <p>{props.name}</p>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', marginTop: '10px', justifyContent: 'space-between' }}>
                <b className="price">
                    {currencyFormat(props.discount_price === null ? props.price : props.discount_price)}
                </b>
                {props.discount_price !== null && (
                    <span style={{ textDecoration: 'line-through' }}>{currencyFormat(props.price)}</span>
                )}
            </div>
        </div>
    );
};

export default ProductItem;
