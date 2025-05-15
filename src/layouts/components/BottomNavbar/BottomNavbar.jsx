import React, { useState } from 'react';
import { FaMoneyBill, FaRegUserCircle } from 'react-icons/fa';
import { FaArrowsRotate, FaCartShopping } from 'react-icons/fa6';
import { IoHome } from 'react-icons/io5';
import { useNavigate } from 'react-router-dom';
import { useProfile } from '~/hooks/useProfile';

const BottomNavbar = () => {
    const { data: profile } = useProfile();
    const navigate = useNavigate();
    const [select, setSelect] = useState(3);

    const handleLink = (number, link) => {
        setSelect(number);
        navigate(link);
    };

    return (
        <div className="bottom-navbar grid">
            <div className="bottom-navbar-in wide">
                <div className={`select-div select-${select}`}></div>
                <div
                    className={`icon-div ${select === 1 ? 'select' : ''}`}
                    onClick={() => handleLink(1, profile ? '/account#dht-point' : '/sign-in')}
                >
                    <FaArrowsRotate className="icon" />
                    <p>Chuyển điểm</p>
                </div>
                <div
                    className={`icon-div ${select === 2 ? 'select' : ''}`}
                    onClick={() => handleLink(2, profile ? '/account#dht-point' : '/sign-in')}
                >
                    <FaMoneyBill className="icon" />
                    <p>Rút tiền</p>
                </div>
                <div className={`icon-div ${select === 3 ? 'select' : ''}`} onClick={() => handleLink(3, '/')}>
                    <IoHome className="icon" />
                    <p>Trang chủ</p>
                </div>
                <div className={`icon-div ${select === 4 ? 'select' : ''}`} onClick={() => handleLink(4, '/cart')}>
                    <FaCartShopping className="icon" />
                    <p>Giỏ hàng</p>
                </div>
                <div
                    className={`icon-div ${select === 5 ? 'select' : ''}`}
                    onClick={() => handleLink(5, profile ? '/account' : '/sign-in')}
                >
                    <FaRegUserCircle className="icon" />
                    <p>{profile ? 'Tài khoản' : 'Đăng nhập'}</p>
                </div>
            </div>
        </div>
    );
};

export default BottomNavbar;
