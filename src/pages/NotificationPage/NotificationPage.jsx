import { Modal } from 'antd';
import dayjs from 'dayjs';
import React, { useState } from 'react';
import images from '~/assets/images';
import Loading from '~/components/Loading/Loading';
import Pagination from '~/components/Pagination/Pagination';
import { useGetNoti } from '~/hooks/useGetNoti';
import { readAll, readOne } from '~/services/UserServices';

const NotificationPage = () => {
    const [page, setPage] = useState(1);
    const { data, isLoading, refetch } = useGetNoti({ page: 1 });
    const [showNoti, setShowNoti] = useState(false);
    const [dataNoti, setDataNoti] = useState(null);
    // console.log(data);

    const handleShow = (value) => {
        setShowNoti(true);
        setDataNoti(value);
    };

    const handleClose = () => {
        setShowNoti(false);
        // setDataNoti(null);
    };

    const handleRead = async (id) => {
        await readOne({ notificationId: id });
        refetch();
    };

    const handleReadAll = async () => {
        await readAll();
        refetch();
    };

    if (isLoading) {
        <Loading />;
    }
    return (
        <div className="motion notifi-div">
            <div className="d-flex justify-content-between">
                <h5>Thông báo</h5>
                <p className="read-all" onClick={handleReadAll}>
                    Đánh dấu là đã đọc
                </p>
            </div>
            <hr />
            {data?.array.length > 0 ? (
                <>
                    {data?.array.map((item) => (
                        <div
                            className="notifi-item"
                            onClick={() => {
                                item.isRead === 0 && handleRead(item.id);
                                handleShow(item);
                            }}
                        >
                            <div>
                                <h5>{item.title}</h5>
                                <p className="time">{dayjs(item.createdAt).format('hh:mm:ss DD/MM/YYYY')}</p>
                            </div>
                            <div>
                                <div className={`cicrle ${item.isRead === 0 && 'noread'}`}></div>
                            </div>
                        </div>
                    ))}
                    <Pagination
                        length={data.total}
                        limit={10}
                        onCurrentPage={(value) => setPage(value)}
                        currentPage={page}
                    />
                </>
            ) : (
                <div className="mt-3 d-flex flex-column align-items-center mt-5">
                    <img src={images.noproducts} style={{ height: '100px', width: 'auto' }} alt="" />
                    <h5 className="text-center mt-3">Không có thông báo nào</h5>
                </div>
            )}
            {dataNoti !== null && (
                <Modal
                    width={{
                        xs: '90%',
                        sm: '80%',
                        md: '70%',
                        lg: '60%',
                        xl: '50%',
                        xxl: '40%',
                    }}
                    title={<h4>{dataNoti.title}</h4>}
                    open={showNoti}
                    onCancel={handleClose}
                    cancelText="Đóng"
                    okButtonProps={{ style: { display: 'none' } }}
                    centered
                >
                    <hr />
                    <div className="noti-modal" dangerouslySetInnerHTML={{ __html: dataNoti.message }}></div>
                </Modal>
            )}
        </div>
    );
};

export default NotificationPage;
