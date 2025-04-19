import React from 'react';
import { Rating } from 'react-simple-star-rating';
import { numberWithDots } from '~/utils/numberWithDots';

const WalletItem = ({ img, point, name, level }) => {
    return (
        <div className="wallet-div">
            <div className="img-circle">
                <img src={img} alt="" />
            </div>
            <div className="info-text">
                {level ? (
                    <h5>
                        <Rating
                            iconsCount={level}
                            fillColor="#4f7f12"
                            initialValue={level}
                            size={20}
                            readonly
                            allowFraction
                        />
                    </h5>
                ) : (
                    <h5>{numberWithDots(point)} điểm</h5>
                )}
                <p>{name}</p>
            </div>
        </div>
    );
};

export default WalletItem;
