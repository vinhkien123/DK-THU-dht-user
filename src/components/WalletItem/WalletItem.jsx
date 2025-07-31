import React from 'react';
import { FaStar } from 'react-icons/fa';
import { numberWithDots } from '~/utils/numberWithDots';

const WalletItem = ({ img, point, name, levelOld, levelNew, id, type = 'điểm' }) => {
    let array = [];

    for (let index = 1; index <= (levelNew ? levelNew : levelOld); index++) {
        array.push(index);
    }
    // useEffect(() => {
    // }, [levelNew, array]);
    // console.log(expired);

    return (
        <div className="wallet-div" id={id}>
            <div className="img-circle">
                <img src={img} alt="" />
            </div>
            <div className="info-text">
                {levelOld ? (
                    <h5>
                        {array.map((item) => (
                            <FaStar
                                key={item}
                                // className={`star ${item === levelNew && (animation ? 'star-hidden' : 'ok')}`}
                                color="#4f7f12"
                                // size={18}
                            />
                        ))}
                    </h5>
                ) : (
                    <h5>
                        {numberWithDots(point)} {type}
                    </h5>
                )}
                <p className="name">{name}</p>
                {/* {expired && (
                    <p className="time">
                        {numberWithDots(expired.amount - expired.used_amount)} điểm sẽ hết hạn vào <br />
                        {dayjs(expired.expired_at).format('hh:mm DD/MM/YYYY')}
                    </p>
                )} */}
            </div>
        </div>
    );
};

export default WalletItem;
