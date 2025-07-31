import React from 'react';
import { IoMdClose } from 'react-icons/io';
import { useNotification } from '~/contexts/NotificationContext';
import { useGetNoti } from '~/hooks/useGetNoti';
import Loading from '../Loading/Loading';

const Notification = () => {
    const { show, handleCloseNoti } = useNotification();
    const { data, isLoading } = useGetNoti({ page: 1 });

    // console.log(data);

    if (isLoading) {
        <Loading />;
    }

    return (
        <div className={`notifi-div ${show ? 'show' : ''}`}>
            <div className="d-flex justify-content-between align-items-center">
                <h4>Thông báo</h4>
                <IoMdClose size={24} style={{ cursor: 'pointer' }} onClick={handleCloseNoti} />
            </div>
            <hr />
            {data.array.map((item) => (
                <div className="notifi-item">
                    <h5>{item.title}</h5>
                    <div dangerouslySetInnerHTML={{ __html: item.message }}></div>
                    {/* <p>{item.message}</p> */}
                </div>
            ))}
        </div>
    );
};

export default Notification;
