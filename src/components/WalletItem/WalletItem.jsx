import React from 'react';
import { FaStar } from 'react-icons/fa';
import { Rating } from 'react-simple-star-rating';
import { numberWithDots } from '~/utils/numberWithDots';

const WalletItem = ({ img, point, name, levelOld, levelNew, animation, id }) => {
    let array = [];

    for (let index = 1; index <= (levelNew ? levelNew : levelOld); index++) {
        array.push(index);
    }
    // useEffect(() => {
    // }, [levelNew, array]);
    console.log(animation);

    return (
        <div className="wallet-div" id={id}>
            <div className="img-circle">
                <img src={img} alt="" />
            </div>
            <div className="info-text">
                {levelOld ? (
                    <h5>
                        {/* <Rating
                            iconsCount={levelOld}
                            fillColor="#4f7f12"
                            initialValue={levelOld}
                            size={20}
                            readonly
                            allowFraction
                        /> */}
                        {array.map((item) => (
                            <FaStar
                                key={item}
                                className={`star ${item === levelNew && (animation ? 'star-hidden' : 'ok')}`}
                                color="#4f7f12"
                                // size={18}
                            />
                        ))}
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
