import React from 'react';
import { useNavigate } from 'react-router-dom';
import { API_CONFIG } from '~/configs/apiConfig';
import { currencyFormat } from '~/utils/currencyFormat';
import { parseImages } from '~/utils/parseImages';

const ProductItem = ({ props }) => {
    const navigate = useNavigate();

    const handleClick = () => {
        navigate(`/product/${props.search_text}/${props.id}`);
    };

    // console.log(parseImages(props.imgs));
    // const imgsArray = parseImages(props.imgs);
    // console.log(props.imgs);

    return (
        <div className="product-item" onClick={handleClick}>
            <div style={{ flex: 1 }}>
                <img
                    src={`${API_CONFIG.IMAGE_URL}/${parseImages(props.imgs)[0]}`}
                    alt=""
                    style={{ width: '100%', height: '250px', objectFit: 'contain', position: 'relative' }}
                />
            </div>
            {/* {props.discount >= 0 && props.discount && (
                <div className="banner-dis">
                    <b>-{props.discount}%</b>
                </div>
            )} */}
            <p className='mt-2' style={{ fontSize: '0.8rem' }}>{props.category_name.toUpperCase()}</p>
            <div style={{ flex: 1 }}>
                <p>{props.name}</p>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', marginTop: '20px', gap: 'auto' }}>
                <b style={{ color: 'rgb(247, 47, 47)' }}>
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
