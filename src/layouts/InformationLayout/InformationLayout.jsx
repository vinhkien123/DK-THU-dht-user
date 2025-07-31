import React from 'react';
import { Link } from 'react-router-dom';

const InformationLayout = ({ children }) => {
    return (
        <div className="information-layout motion">
            <div className="common-div">{children}</div>
            <div>
                <div className="common-div">
                    <h4>Thông tin về công ty</h4>
                    <ul className="mt-3 d-flex flex-column gap-3">
                        <li>Giới thiệu về DHT Shop</li>
                        <li>Liên hệ</li>
                        <li>Tuyển dụng</li>
                    </ul>
                </div>
                <div className="common-div">
                    <h4>Chính sách và quy định</h4>
                    <ul className="mt-3 d-flex flex-column gap-3">
                        <li>
                            <Link to={'/regulatory-policy'}>Chính sách và quy định chung</Link>
                        </li>
                        <li>
                            <Link to={'/privacy-policy'}>Chính sách bảo mật</Link>
                        </li>
                        <li>
                            <Link to={'/delivery-policy'}>Chính sách giao hàng</Link>
                        </li>
                        <li>
                            <Link to={'/warranty-policy'}>Chính sách bảo hành</Link>
                        </li>
                    </ul>
                </div>
                <div className="common-div">
                    <h4>Tài khoản và thành viên</h4>
                    <ul className="mt-3 d-flex flex-column gap-3">
                        <li>
                            <Link to={'/sign-in'}>Đăng ký/Đăng nhập</Link>
                        </li>
                        {/* <li>Mã giảm giá</li> */}
                        <li>
                            <Link to={'/account/edit-account'}>Thay đổi thông tin</Link>
                        </li>
                        <li>
                            <Link to={'/account/orders'}>Quản lý đơn hàng</Link>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default InformationLayout;
