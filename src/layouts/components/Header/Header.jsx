import React, { useState } from 'react';
import logo from '../../../assets/images/logo.jpeg';
import Search from '../Search/Search';
import Navbar from '../Navbar/Navbar';
import { Offcanvas } from 'react-bootstrap';
import { BsList } from 'react-icons/bs';
import { Link } from 'react-router-dom';
import { faCircleQuestion, faPhone, faUser } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { IoIosArrowDown } from 'react-icons/io';
import { useGetAll } from '~/hooks/useGetAll';
import { getAllCategory } from '~/services/CategoryService';
import { API_CONFIG } from '~/configs/apiConfig';
import { FaHome, FaLightbulb, FaPhoneAlt, FaQuestionCircle } from 'react-icons/fa';
import { IoSearch, IoTimeSharp } from 'react-icons/io5';
import { MdEmail } from 'react-icons/md';

const Header = () => {
    const [show, setShow] = useState(false);
    const { data: categories } = useGetAll(getAllCategory);
    const [select, setSelect] = useState(null);

    const handleSelect = (index) => {
        console.log(index);
        setSelect((pre) => (pre !== index ? index : null));
    };

    return (
        <div style={{ zIndex: 11 }}>
            <div style={{ backgroundColor: 'var(--primary)', width: '100%' }}>
                <div className="header grid wide">
                    <Link to={'/'}>
                        <img src={logo} alt="" />
                    </Link>
                    <Search />
                    <Navbar />
                </div>
            </div>
            <div className="header-small">
                <div style={{ backgroundColor: 'var(--primary)' }}>
                    <div className="grid wide">
                        <div className="header-small-above">
                            <BsList
                                size={30}
                                color="white"
                                className="icon-list"
                                onClick={() => setShow((pre) => !pre)}
                                style={{ cursor: 'pointer' }}
                            />
                            <div className="img-div">
                                <Link to={'/'}>
                                    <img src={logo} alt="" />
                                </Link>
                            </div>
                            <div className="nav">
                                <Navbar />
                            </div>
                        </div>
                    </div>
                </div>
                <div className="search-div grid wide">
                    <Search />
                </div>
                <Offcanvas show={show} onHide={() => setShow(false)} style={{ width: '280px' }}>
                    {/* <Offcanvas.Body> */}
                    <div className="header-offcanvas">
                        <div className="item" onClick={() => handleSelect(0)}>
                            <div className="d-flex align-items-center gap-1">
                                <FontAwesomeIcon icon={faCircleQuestion} size="xl" className="icon-nav" />
                                <p className="mb-0 ms-2">Hỗ trợ</p>
                            </div>
                            <IoIosArrowDown size={20} />
                        </div>
                        <div className={`item-child ${select === 0 ? 'show' : ''}`}>
                            <div className="py-3 d-flex flex-column gap-2">
                                <Link className="d-flex align-items-center gap-1 link">
                                    <IoSearch />
                                    <p>Tra cứu đơn hàng</p>
                                </Link>
                                <Link className="d-flex align-items-center gap-1 link">
                                    <FaHome />
                                    <p>Trung tâm bảo hành</p>
                                </Link>
                                <Link className="d-flex align-items-center gap-1 link">
                                    <FaQuestionCircle />
                                    <p>Tư vấn trả góp</p>
                                </Link>
                                <Link className="d-flex align-items-center gap-1 link">
                                    <FaLightbulb />
                                    <p>Kinh nghiệm cho vay</p>
                                </Link>
                            </div>
                        </div>
                        <div className="crossbar"></div>
                        <div className="item" onClick={() => handleSelect(1)}>
                            <div className="d-flex align-items-center gap-1">
                                <FontAwesomeIcon icon={faPhone} size="xl" className="icon-nav" />
                                <p className="mb-0 ms-2">Hotline</p>
                            </div>
                            <IoIosArrowDown size={20} />
                        </div>
                        <div className={`item-child ${select === 1 ? 'show' : ''}`}>
                            <div className="py-3 d-flex flex-column gap-2">
                                <Link className="d-flex align-items-center gap-1 link">
                                    <FaPhoneAlt />
                                    <p>01234567</p>
                                </Link>
                                <Link className="d-flex align-items-center gap-1 link">
                                    <IoTimeSharp />
                                    <p>Thời gian: 9h - 18h</p>
                                </Link>
                                <Link className="d-flex align-items-center gap-1 link">
                                    <MdEmail />
                                    <p>Email: abc@gmail.com</p>
                                </Link>
                            </div>
                        </div>
                        <div className="crossbar"></div>
                        <div className="item">
                            <div className="d-flex align-items-center gap-1">
                                <FontAwesomeIcon icon={faUser} size="xl" className="icon-nav" />
                                <p className="mb-0 ms-2">Tài khoản</p>
                            </div>
                            {/* <IoIosArrowDown size={20} /> */}
                        </div>
                        <div className="crossbar"></div>
                        {categories.map((item, index) => (
                            <div>
                                <div className="item" onClick={() => handleSelect(index + 2)}>
                                    <div className="d-flex align-items-center gap-1">
                                        <img
                                            src={`${API_CONFIG.IMAGE_URL}/${item.img}`}
                                            style={{ height: '20px', width: 'auto' }}
                                            alt=""
                                        />
                                        <p className="mb-0 ms-2">{item.name}</p>
                                    </div>
                                    {item.sub_categories.length > 0 && <IoIosArrowDown size={20} />}
                                </div>
                                <div className="crossbar"></div>
                                {item.sub_categories.length > 0 && (
                                    <div className={`item-child ${select === index + 2 ? 'show' : ''}`}>
                                        <div className="py-3 d-flex flex-column gap-2">
                                            {item.sub_categories.map((min) => (
                                                <Link
                                                    key={min.id}
                                                    Link
                                                    className="d-flex align-items-center gap-1 link"
                                                >
                                                    <p>{min.name}</p>
                                                </Link>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                    {/* </Offcanvas.Body> */}
                </Offcanvas>
            </div>
        </div>
    );
};

export default Header;
