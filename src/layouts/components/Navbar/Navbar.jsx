import { faCartShopping, faCircleQuestion, faPhone, faUser } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import React, { useState } from 'react';
import { IoIosArrowDown } from 'react-icons/io';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import Help from '~/components/Help/Help';
import Hotline from '../Hotline/Hotline';
import { API_CONFIG } from '~/configs/apiConfig';

const Navbar = () => {
    const lengthCart = useSelector((state) => state.cart.lengthCart);
    const [show, setShow] = useState(null);
    const user = useSelector((state) => state.auth.user);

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
                    <Link to={user === null ? '/sign-in' : '/account'} className="link-no-underline">
                        {user?.avatar ? (
                            <img
                                src={`${API_CONFIG.AVATAR_URL}/${user.avatar}`}
                                style={{ width: '35px', height: '35px', borderRadius: '50%', objectFit: 'cover' }}
                                alt=""
                            />
                        ) : (
                            <FontAwesomeIcon icon={faUser} size="xl" className="icon-nav" />
                        )}
                        <b className="mb-0 ms-2 text-white">{user !== null ? user.full_name : 'Đăng nhập'}</b>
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
