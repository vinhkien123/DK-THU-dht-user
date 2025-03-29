import React, { useState } from 'react';
// import { listCate } from '../../constants';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronDown } from '@fortawesome/free-solid-svg-icons';
import { listCate } from '~/constants';

const FeaturedCategories = () => {
    const [clicked, setClicked] = useState(false);

    const handleMore = () => {
        setClicked(true);
    };

    const visibleList = clicked ? listCate : listCate.slice(0, 10);

    return (
        <div className="fetucate mt-4">
            <h5>Danh mục nổi bật</h5>
            <div className="fetucate-list mt-4">
                {visibleList.map((item, index) => (
                    <div key={index} className="fetucate-item">
                        <img src={item.img} alt="" style={{ width: '50px', height: 'auto' }} />
                        <p className="text-center mt-2" style={{ fontSize: '1.2rem' }}>
                            {item.name}
                        </p>
                    </div>
                ))}
            </div>
            <div className="see-more" onClick={handleMore}>
                {!clicked ? (
                    <>
                        <p>Xem thêm chuyên mục</p>
                        <FontAwesomeIcon icon={faChevronDown} size="xs" />
                    </>
                ) : (
                    <p>Hết!</p>
                )}
            </div>
        </div>
    );
};

export default FeaturedCategories;
