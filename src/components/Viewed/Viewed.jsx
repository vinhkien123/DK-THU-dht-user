import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import ProductItem from '../ProductItem/ProductItem';
import images from '~/assets/images';
import { removeViewed } from '~/store/slices/ViewedSlices';

const Viewed = () => {
    const viewedItems = useSelector((state) => state.viewed.viewedItems);
    const dispatch = useDispatch();

    const handleRemove = () => {
        dispatch(removeViewed());
    };

    return (
        <div className="common-div mb-3">
            <div className="d-flex justify-content-between">
                <div className="d-flex align-items-center gap-2 mb-3">
                    <img src={images.icon_daxem} style={{ height: '25px', width: 'auto' }} alt="" />
                    <h4>Bạn đã xem</h4>
                </div>
                <p style={{ cursor: 'pointer' }} onClick={handleRemove}>
                    Xoá lịch sử
                </p>
            </div>
            {viewedItems.length > 0 ? (
                <div className="list-viewed">
                    {viewedItems.map((item) => (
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
