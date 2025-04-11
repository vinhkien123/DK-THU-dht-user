import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import ItemOrder from '~/components/ItemOrder/ItemOrder';
import { getOrders } from '~/services/UserServices';

const PurchaseHistoryPage = () => {
    const user = useSelector((state) => state.auth.user);
    const [status, setStatus] = useState('all');
    const [orders, setOrders] = useState([]);

    useEffect(() => {
        const fetch = async () => {
            const data = await getOrders(user.token, 10, 1, status);
            setOrders(data);
        };
        fetch();
    }, [user.token, status]);
    // console.log(orders);

    return (
        <div className="purchase-div">
            <div className="purchase-header-div">
                <div className="purchase-header">
                    <div className="header-item" onClick={() => setStatus('all')}>
                        <p>Tất cả</p>
                    </div>
                    <div className="header-item" onClick={() => setStatus('pending')}>
                        <p>Đang xử lý</p>
                    </div>
                    <div className="header-item" onClick={() => setStatus('success')}>
                        <p>Hoàn thành</p>
                    </div>
                    <div className="header-item" onClick={() => setStatus('cancel')}>
                        <p>Đã hủy</p>
                    </div>
                </div>
                <div className={`cross-select ${status}`}></div>
                <div className="cross-ordrer"></div>
            </div>
            <div>{orders.length > 0 && orders.map((item) => <ItemOrder key={item.id} props={item} />)}</div>
        </div>
    );
};

export default PurchaseHistoryPage;
