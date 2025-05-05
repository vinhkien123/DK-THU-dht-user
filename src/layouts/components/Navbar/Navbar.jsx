import { faCartShopping, faCircleQuestion, faPhone, faUser } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import React, { useEffect, useState } from 'react';
import { IoIosArrowDown } from 'react-icons/io';
import { useSelector } from 'react-redux';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import Hotline from '../Hotline/Hotline';
import { API_CONFIG } from '~/configs/apiConfig';
import AccountItem from '../AccountItem/AccountItem';
import Help from '../Help/Help';
import { useProfile } from '~/hooks/useProfile';

const Navbar = () => {
    const lengthCart = useSelector((state) => state.cart.lengthCart);
    const [show, setShow] = useState(null);
    // const user = useSelector((state) => state.auth.user);
    const { data: profile } = useProfile();
    const navigate = useNavigate();
    const location = useLocation();

    // console.log(show);

    const handleShow = (select) => {
        setShow(select);
    };

    const handleClose = () => {
        setShow(null);
    };

    useEffect(() => {
        setShow(null);
    }, [location.pathname]);

    const handleLogin = () => {
        // console.log('aa');

        navigate('/sign-in');
        setShow(null);
    };

    return (
        <div>
            <ul className="navbar">
                <li
                    onMouseEnter={() => handleShow('help')}
                    onMouseLeave={() => handleClose()}
                    style={{ position: 'relative' }}
                    className="nav-hidden"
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
                    className="nav-hidden"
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
                <li
                    onMouseEnter={() => profile && handleShow('account')}
                    onMouseLeave={() => profile && handleClose()}
                    style={profile ? { position: 'relative' } : undefined}
                    className="nav-hidden"
                >
                    <div onClick={() => !profile && handleLogin()} className="link-no-underline">
                        <div className="d-flex align-items-center">
                            {profile && profile.avatar !== null ? (
                                <img
                                    src={`${API_CONFIG.AVATAR_URL}/${profile.avatar}`}
                                    style={{ width: '35px', height: '35px', borderRadius: '50%', objectFit: 'cover' }}
                                    alt=""
                                />
                            ) : (
                                <FontAwesomeIcon icon={faUser} size="xl" className="icon-nav" />
                            )}
                            <div className="name-wrap">
                                <b className="mb-0 mx-2 text-white" title={profile && profile.full_name}>
                                    {profile ? profile.full_name : 'Đăng nhập'}
                                </b>
                            </div>
                            {profile && <IoIosArrowDown color="white" className="icon" />}
                        </div>
                        {profile && (
                            <div className={`dropdown ${show === 'account' ? 'show' : ''}`}>
                                <div className="drop2">
                                    <div className="corner"></div>
                                    <div className="item-div">
                                        <AccountItem />
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </li>
                <li>
                    <Link to={'/cart'} className="link-no-underline d-flex">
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
