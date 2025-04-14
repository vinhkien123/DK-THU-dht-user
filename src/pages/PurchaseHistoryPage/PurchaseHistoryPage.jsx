import React, { useEffect, useState } from 'react';
import ItemOrder from '~/components/ItemOrder/ItemOrder';
import Limit from '~/components/Limit/Limit';
import Loading from '~/components/Loading/Loading';
import Pagination from '~/components/Pagination/Pagination';
import { getOrders } from '~/services/UserServices';

const PurchaseHistoryPage = () => {
    const [status, setStatus] = useState('all');
    const [orders, setOrders] = useState([]);
    const [limit, setLimit] = useState(5);
    const [total, setTotal] = useState(0);
    const [page, setPage] = useState(1);
    // const [loading, setLoading] = useState(true);

    useEffect(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, [page]);

    useEffect(() => {
        const fetch = async () => {
            try {
                // setLoading(true);
                const data = await getOrders(limit, page, status);
                setOrders(data.array);
                setTotal(data.total);
            } catch (error) {
                console.log(error);
            }
            // finally {
            //     setLoading(false);
            // }
        };
        fetch();
    }, [status, limit, page]);
    // console.log(orders);

    return (
        <div className="purchase-div">
            <div className="purchase-header-div">
                <div className="purchase-header">
                    <div
                        className="header-item"
                        onClick={() => {
                            setStatus('all');
                            setPage(1);
                        }}
                    >
                        <p>Tất cả</p>
                    </div>
                    <div
                        className="header-item"
                        onClick={() => {
                            setStatus('pending');
                            setPage(1);
                        }}
                    >
                        <p>Đang xử lý</p>
                    </div>
                    <div
                        className="header-item"
                        onClick={() => {
                            setStatus('success');
                            setPage(1);
                        }}
                    >
                        <p>Hoàn thành</p>
                    </div>
                    <div
                        className="header-item"
                        onClick={() => {
                            setStatus('cancel');
                            setPage(1);
                        }}
                    >
                        <p>Đã hủy</p>
                    </div>
                </div>
                <div className={`cross-select ${status}`}></div>
                <div className="cross-ordrer"></div>
            </div>
            <div>
                {
                    //     loading ? (
                    //     <div className="mt-5">
                    //         <Loading />
                    //     </div>
                    // ) :
                    orders.length > 0 ? (
                        <div>
                            <Limit
                                limit={limit}
                                onLimit={(value) => {
                                    setLimit(value);
                                    setPage(1);
                                }}
                                type="đơn hàng"
                            />
                            <div className="d-flex flex-column gap-4">
                                {orders.map((item) => (
                                    <ItemOrder key={item.id} props={item} />
                                ))}
                            </div>
                            <Pagination
                                length={total}
                                limit={limit}
                                onCurrentPage={(value) => setPage(value)}
                                currentPage={page}
                            />
                        </div>
                    ) : (
                        <div className="mt-3">
                            <p>Không có đơn hàng nào.</p>
                        </div>
                    )
                }
            </div>
        </div>
    );
};

export default PurchaseHistoryPage;
