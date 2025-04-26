import { faCircleQuestion, faPhone, faUser } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import React, { useEffect, useRef, useState } from 'react';
import { Offcanvas } from 'react-bootstrap';
import { IoIosArrowDown } from 'react-icons/io';

import { Link, useNavigate } from 'react-router-dom';
import Help from '~/layouts/components/Help/Help';
import { API_CONFIG } from '~/configs/apiConfig';
import Hotline from '../Hotline/Hotline';
import AccountItem from '../AccountItem/AccountItem';
import { useProfile } from '~/hooks/useProfile';

const OffcanvasPanel = ({ categories, show, handleClose }) => {
    const [select, setSelect] = useState(null);
    // const user = useSelector((state) => state.auth.user);
    const { data: profile } = useProfile();
    const indexRef = useRef(2);
    const navigate = useNavigate();

    useEffect(() => {
        profile ? (indexRef.current = 3) : (indexRef.current = 2);
    }, [profile]);

    const handleSelect = (index) => {
        console.log(index);
        setSelect((pre) => (pre !== index ? index : null));
    };

    const handleLogin = () => {
        navigate('/sign-in');
    };

    const handleLink = (slug, id, name, sub) => {
        navigate(`/shop/${slug}/${id}`, { state: { name: name, from: sub || null } });
        handleClose();
    };

    return (
        <Offcanvas show={show} onHide={handleClose} style={{ width: '280px' }}>
            {/* <Offcanvas.Body> */}
            <div className="header-offcanvas">
                {/* Ho tro */}
                <div className="item" onClick={() => handleSelect(0)}>
                    <div className="d-flex align-items-center gap-1 item-link">
                        <FontAwesomeIcon icon={faCircleQuestion} size="xl" className="icon-nav" />
                        <p className="mb-0 ms-2">Hỗ trợ</p>
                    </div>
                    <IoIosArrowDown size={20} className={`arrow ${select === 0 ? 'up' : ''}`} />
                </div>
                <div className={`item-child ${select === 0 ? 'show' : ''}`}>
                    <Help onClose={handleClose} />
                </div>
                <div className="crossbar"></div>

                {/* Hotline */}
                <div className="item" onClick={() => handleSelect(1)}>
                    <div className="d-flex align-items-center gap-1 item-link">
                        <FontAwesomeIcon icon={faPhone} size="xl" className="icon-nav" />
                        <p className="mb-0 ms-2">Hotline</p>
                    </div>
                    <IoIosArrowDown size={20} className={`arrow ${select === 1 ? 'up' : ''}`} />
                </div>
                <div className={`item-child ${select === 1 ? 'show' : ''}`}>
                    <Hotline />
                </div>
                <div className="crossbar"></div>

                {/* Tai khoan */}
                <div className="item" onClick={() => (profile ? handleSelect(2) : handleLogin())}>
                    <div className="d-flex align-items-center gap-1 item-link">
                        <FontAwesomeIcon icon={faUser} size="xl" className="icon-nav" />
                        <p className="mb-0 ms-2">{profile ? profile.full_name : 'Đăng nhập'}</p>
                    </div>
                    {profile && <IoIosArrowDown size={20} className={`arrow ${select === 2 ? 'up' : ''}`} />}
                </div>
                <div className={`item-child ${select === 2 ? 'show' : ''}`}>
                    <AccountItem onClose={handleClose} />
                </div>
                <div className="crossbar"></div>

                {/* Categories */}
                {categories.map((item, index) => (
                    <div key={index}>
                        <div className="item">
                            <div
                                // to={`/shop/${item.slug}/${item.id}`}
                                // state={{ name: item.name }}
                                onClick={() => handleLink(item.slug, item.id, item.name)}
                                style={{ color: 'gray' }}
                                className="d-flex align-items-center gap-1"
                            >
                                <img
                                    src={`${API_CONFIG.IMAGE_URL}/${item.img}`}
                                    style={{ height: '20px', width: 'auto' }}
                                    alt=""
                                />
                                <p className="mb-0 ms-2">{item.name}</p>
                            </div>
                            {item.sub_categories.length > 0 && (
                                <IoIosArrowDown
                                    onClick={() => handleSelect(index + indexRef)}
                                    className={`arrow ${select === index + indexRef ? 'up' : ''}`}
                                    size={20}
                                />
                            )}
                        </div>
                        <div className="crossbar"></div>
                        {item.sub_categories.length > 0 && (
                            <div className={`item-child ${select === index + indexRef ? 'show' : ''}`}>
                                <div className="py-3 d-flex flex-column gap-2">
                                    {item.sub_categories.map((min) => (
                                        <div
                                            onClick={() => handleLink(min.slug, min.id, min.name, 'sub')}
                                            style={{ cursor: 'pointer' }}
                                            key={min.id}
                                            className="d-flex align-items-center gap-1"
                                        >
                                            <p>{min.name}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                ))}
            </div>
            {/* </Offcanvas.Body> */}
        </Offcanvas>
    );
};

export default OffcanvasPanel;
