import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import ProductItem from '../ProductItem/ProductItem';
import images from '~/assets/images';
import { useNavigate } from 'react-router-dom';
import { removeViewed } from '~/store/slices/ViewedSlices';
import { faChevronRight } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useResize } from '~/hooks/useResize';

const Viewed = ({ viewedItems, amount }) => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const token = useSelector((state) => state.auth.token);
    const { widthDiv } = useResize();
    const [number, setNumber] = useState(5);

    useEffect(() => {
        let limit = widthDiv >= 1024 ? amount : widthDiv >= 740 ? amount - 2 : 2;
        setNumber(limit);
    }, [widthDiv, amount]);

    const handleAll = () => {
        navigate('/account/viewed');
        // dispatch(removeViewed());
    };

    const handleRemove = () => {
        dispatch(removeViewed());
    };

    return (
        <div className="common-div">
            <div className="d-flex justify-content-between">
                <div className="d-flex align-items-center gap-2 mb-3">
                    <img src={images.icon_daxem} style={{ height: '25px', width: 'auto' }} alt="" />
                    <h4>Bạn đã xem</h4>
                </div>
                {token && token !== null ? (
                    <div
                        style={{ cursor: 'pointer', gap: '5px', display: 'flex', alignItems: 'center' }}
                        onClick={handleAll}
                    >
                        <span style={{ fontSize: '1.1rem' }}>Xem tất cả</span>
                        <FontAwesomeIcon icon={faChevronRight} />
                    </div>
                ) : (
                    <p style={{ cursor: 'pointer' }} onClick={handleRemove}>
                        Xóa lịch sử
                    </p>
                )}
            </div>
            {viewedItems.length > 0 ? (
                <div className="list-viewed" style={{ gridTemplateColumns: `repeat(${number}, 1fr)` }}>
                    {viewedItems.slice(0, amount).map((item) => (
                        <ProductItem key={item.id} props={item} />
                    ))}
                </div>
            ) : (
                <p>Không có sản phẩm xem gần đây.</p>
            )}
        </div>
    );
};

export default Viewed;
