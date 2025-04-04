import { faCircleQuestion, faPhone, faUser } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import React, { useState } from 'react';
import { Offcanvas } from 'react-bootstrap';
import { IoIosArrowDown } from 'react-icons/io';

import { Link } from 'react-router-dom';
import Help from '~/components/Help/Help';
import { API_CONFIG } from '~/configs/apiConfig';
import Hotline from '../Hotline/Hotline';

const OffcanvasPanel = ({ categories, show, handleClose }) => {
    const [select, setSelect] = useState(null);

    const handleSelect = (index) => {
        console.log(index);
        setSelect((pre) => (pre !== index ? index : null));
    };

    return (
        <Offcanvas show={show} onHide={handleClose} style={{ width: '280px' }}>
            {/* <Offcanvas.Body> */}
            <div className="header-offcanvas">
                <div className="item" onClick={() => handleSelect(0)}>
                    <div className="d-flex align-items-center gap-1">
                        <FontAwesomeIcon icon={faCircleQuestion} size="xl" className="icon-nav" />
                        <p className="mb-0 ms-2">Hỗ trợ</p>
                    </div>
                    <IoIosArrowDown size={20} className={`arrow ${select === 0 ? 'up' : ''}`} />
                </div>
                <div className={`item-child ${select === 0 ? 'show' : ''}`}>
                    <Help />
                </div>
                <div className="crossbar"></div>
                <div className="item" onClick={() => handleSelect(1)}>
                    <div className="d-flex align-items-center gap-1">
                        <FontAwesomeIcon icon={faPhone} size="xl" className="icon-nav" />
                        <p className="mb-0 ms-2">Hotline</p>
                    </div>
                    <IoIosArrowDown size={20} className={`arrow ${select === 1 ? 'up' : ''}`} />
                </div>
                <div className={`item-child ${select === 1 ? 'show' : ''}`}>
                    <Hotline />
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
                            {item.sub_categories.length > 0 && (
                                <IoIosArrowDown className={`arrow ${select === index + 2 ? 'up' : ''}`} size={20} />
                            )}
                        </div>
                        <div className="crossbar"></div>
                        {item.sub_categories.length > 0 && (
                            <div className={`item-child ${select === index + 2 ? 'show' : ''}`}>
                                <div className="py-3 d-flex flex-column gap-2">
                                    {item.sub_categories.map((min) => (
                                        <Link key={min.id} Link className="d-flex align-items-center gap-1 link">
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
    );
};

export default OffcanvasPanel;
