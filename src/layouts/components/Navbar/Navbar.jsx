import { faCartShopping, faCircleQuestion, faPhone, faUser } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
    return (
        <div>
            <ul className="navbar">
                <li>
                    <FontAwesomeIcon icon={faCircleQuestion} size="xl" className="icon-nav" />
                    <b className="mb-0 ms-2 text-white">Hỗ trợ</b>
                </li>
                <li>
                    <FontAwesomeIcon icon={faPhone} size="xl" className="icon-nav" />
                    <b className="mb-0 ms-2 text-white">Hotline</b>
                </li>
                <li>
                    <Link to={'/dang-nhap'} className='link-no-underline'>
                        <FontAwesomeIcon icon={faUser} size="xl" className="icon-nav" />
                        <b className="mb-0 ms-2 text-white">Đăng nhập</b>
                    </Link>
                </li>
                <li>
                    <Link to={'/gio-hang'} className='link-no-underline'>
                        <FontAwesomeIcon icon={faCartShopping} size="xl" className="icon-nav" />
                        <b className="mb-0 ms-2 text-white">Giỏ hàng</b>
                    </Link>
                </li>
            </ul>
        </div>
    );
};

export default Navbar;
