import React from 'react';
import { Link } from 'react-router-dom';

const NotFoundPage = () => {
    return (
        <div className="found-div common-div motion">
            <p className="title">404</p>
            <div className="found-body">
                <h1>Không tìm thấy trang này</h1>
                <p className="mt-2">
                    Có vẻ như không tìm thấy gì ở trang này. Bạn có thể thử một trang khác hoặc tìm kiếm?
                </p>
                <div className="button-pay mt-3" style={{ width: 'fit-content' }}>
                    <Link to={'/'} style={{ color: 'white', textDecoration: 'none' }}>
                        <p>Quay lại trang chủ</p>
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default NotFoundPage;
