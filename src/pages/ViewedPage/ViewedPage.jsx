import React from 'react';
import { IoTrashOutline } from 'react-icons/io5';
import { useDispatch, useSelector } from 'react-redux';
import ProductItem from '~/components/ProductItem/ProductItem';
import { removeViewed } from '~/store/slices/ViewedSlices';

const ViewedPage = () => {
    const viewedItems = useSelector((state) => state.viewed.viewedItems);
    const dispatch = useDispatch();

    const handleRemove = () => {
        dispatch(removeViewed());
    };

    return (
        <div className="motion">
            <div className="d-flex align-items-center justify-content-between gap-3">
                <h5>Sản phẩm đã xem gần đây</h5>
                <div className="trash-button" onClick={handleRemove}>
                    <IoTrashOutline />
                    <p>Xóa lịch sử</p>
                </div>
            </div>
            <hr />
            {viewedItems.length > 0 ? (
                <div className="list-viewed-page">
                    {viewedItems.map((item) => (
                        <ProductItem key={item.id} props={item} noTitle={true} />
                    ))}
                </div>
            ) : (
                <p>Không có sản phẩm xem gần đây.</p>
            )}
        </div>
    );
};

export default ViewedPage;
