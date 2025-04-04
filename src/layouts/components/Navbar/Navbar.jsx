import { faCartShopping, faCircleQuestion, faPhone, faUser } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import React, { useState } from 'react';
import { FaHome, FaLightbulb, FaPhone, FaPhoneAlt, FaQuestionCircle } from 'react-icons/fa';
import { IoIosArrowDown } from 'react-icons/io';
import { IoSearch, IoTimeSharp } from 'react-icons/io5';
import { MdEmail } from 'react-icons/md';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import Help from '~/components/Help/Help';
import Hotline from '../Hotline/Hotline';

const Navbar = () => {
    const lengthCart = useSelector((state) => state.cart.lengthCart);
    const [show, setShow] = useState(null);

    const handleShow = (select) => {
        setShow(select);
    };

    const handleClose = () => {
        setShow(null);
    };

    return (
        <div>
            <ul className="navbar">
                <li
                    onMouseEnter={() => handleShow('help')}
                    onMouseLeave={() => handleClose()}
                    style={{ position: 'relative' }}
                >
                    <FontAwesomeIcon icon={faCircleQuestion} size="xl" className="icon-nav" />
                    <b className="mb-0 mx-2 text-white">Hỗ trợ</b>
                    <IoIosArrowDown color="white" className="icon" />
                    <div className={`dropdown ${show === 'help' ? 'show' : ''}`}>
                        <div className="drop2">
                            <div className="corner"></div>
                            <div className="item-div">
                                <Help />
                            </div>
                        </div>
                    </div>
                </li>
                <li
                    onMouseEnter={() => handleShow('hotline')}
                    onMouseLeave={() => handleClose()}
                    style={{ position: 'relative' }}
                >
                    <FontAwesomeIcon icon={faPhone} size="xl" className="icon-nav" />
                    <b className="mb-0 mx-2 text-white">Hotline</b>
                    <IoIosArrowDown color="white" className="icon" />
                    <div className={`dropdown ${show === 'hotline' ? 'show' : ''}`}>
                        <div className="drop2">
                            <div className="corner"></div>
                            <div className="item-div">
                                <Hotline />
                            </div>
                        </div>
                    </div>
                </li>
                <li>
                    <Link to={'/dang-nhap'} className="link-no-underline">
                        <FontAwesomeIcon icon={faUser} size="xl" className="icon-nav" />
                        <b className="mb-0 ms-2 text-white">Đăng nhập</b>
                    </Link>
                </li>
                <li>
                    <Link to={'/gio-hang'} className="link-no-underline d-flex">
                        <div className="cart-number">
                            <FontAwesomeIcon icon={faCartShopping} size="xl" className="icon-nav" />
                            {lengthCart > 0 && (
                                <div>
                                    <p>{lengthCart}</p>
                                </div>
                            )}
                        </div>
                        <b className="mb-0 ms-2 text-white">Giỏ hàng</b>
                    </Link>
                </li>
            </ul>
        </div>
    );
};

export default Navbar;
