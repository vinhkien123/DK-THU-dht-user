import React from 'react';
import { numberWithDots } from '~/utils/numberWithDots';

const WalletItem = ({ img, point, name }) => {
    return (
        <div className="wallet-div">
            <div className="img-circle">
                <img src={img} alt="" />
            </div>
            <div className="info-text">
                <h5>{numberWithDots(point)} điểm</h5>
                <p>{name}</p>
            </div>
        </div>
    );
};

export default WalletItem;
