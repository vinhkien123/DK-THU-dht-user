import React from 'react';

const WalletItem = ({ img, point, name }) => {
    return (
        <div className="wallet-div">
            <div className="img-circle">
                <img src={img} alt="" />
            </div>
            <div className="info-text">
                <h4>{point} điểm</h4>
                <p>{name}</p>
            </div>
        </div>
    );
};

export default WalletItem;
