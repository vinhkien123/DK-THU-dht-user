import React from 'react';
import { useNavigate } from 'react-router-dom';
import { currencyFormat } from '~/utils/currencyFormat';
import { updatePrice } from '~/utils/updatePrice';

const ProductItem = ({ props }) => {
    const navigate = useNavigate();

    const handleClick = () => {
        navigate(`/san-pham/${props.slug}`);
    };
    return (
        <div className="product-item" onClick={handleClick}>
            <div style={{ flex: 1 }}>
                <img
                    src={props.img[0]}
                    alt=""
                    style={{ width: '100%', height: '250px', objectFit: 'contain', position: 'relative' }}
                />
            </div>
            {/* {props.discount >= 0 && props.discount && (
                <div className="banner-dis">
                    <b>-{props.discount}%</b>
                </div>
            )} */}
            <p>{props.type}</p>
            <div style={{ flex: 1 }}>
                <p>{props.name}</p>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', marginTop: '20px', gap: 'auto' }}>
                <b style={{ color: 'rgb(247, 47, 47)' }}>{currencyFormat(updatePrice(props.price, props.discount))}</b>
                {props.discount >= 0 && props.discount && (
                    <span style={{ textDecoration: 'line-through' }}>{currencyFormat(props.price)}</span>
                )}
            </div>
        </div>
    );
};

export default ProductItem;
