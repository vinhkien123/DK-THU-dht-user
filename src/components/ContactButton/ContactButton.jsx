import React, { useEffect, useState } from 'react';
import { FaFacebookF, FaPhoneSquareAlt } from 'react-icons/fa';
import { FaPhoneVolume } from 'react-icons/fa';
import { MdOutlinePhoneAndroid } from 'react-icons/md';
import { FaFacebookSquare } from 'react-icons/fa';
import { IoMdClose } from 'react-icons/io';
import { infoConfig } from '~/configs/infoConfig';
import images from '~/assets/images';
import { IoClose } from 'react-icons/io5';

const ContactButton = () => {
    const [show, setShow] = useState(0);
    const [showSelect, setShowSelect] = useState(false);
    const [close, setClose] = useState(false);

    useEffect(() => {
        const interval = setInterval(() => {
            setShow((pre) => (pre + 1) % 5);
        }, 2000);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className={`contact-button ${close ? 'close-contact' : ''}`}>
            <div className={`contact-button-1 ${showSelect ? 'show' : ''}`}>
                <a href={infoConfig.facebook} target="_blank" className="text-decoration-none">
                    <div className="select-item hr">
                        <div className="icon-item first">
                            <FaFacebookSquare size={22} color="white" />
                        </div>
                        <div>
                            <h6 className="text-black">Facebook</h6>
                            <p>Hỗ trợ 24/7</p>
                        </div>
                    </div>
                </a>
                {/* <hr /> */}
                <div className="select-item hr-mobile">
                    <div className="icon-item last">
                        <MdOutlinePhoneAndroid size={22} color="white" />
                    </div>
                    <div>
                        <h6>Gọi ngay</h6>
                        <p>Liên hệ qua số điện thoại</p>
                    </div>
                </div>

                <a
                    href={`https://zalo.me/${infoConfig.zaloPhone}`}
                    target="_blank"
                    className="text-decoration-none zalo-div"
                >
                    <div className="select-item">
                        <img src={images.zaloicon2} alt="" />
                        <div>
                            <h6 className="text-black">Zalo</h6>
                            <p>Liên hệ qua zalo</p>
                        </div>
                    </div>
                </a>
            </div>
            <div className="contact-button-2" onClick={() => setShowSelect((pre) => !pre)}>
                {showSelect ? (
                    <div className="contact-button-close">
                        <IoMdClose size={30} color="white" />
                    </div>
                ) : (
                    <div>
                        <div className="contact-button-div">
                            <div className={`contact-inside call-now ${show === 0 ? 'show-call' : ''}`}>
                                <FaPhoneSquareAlt color="white" size={30} />
                                <b>Gọi ngay</b>
                            </div>

                            <div className={`circle ${[1, 2, 3, 4].includes(show) ? 'show-circle' : ''}`}>
                                <div className="circle-in">
                                    <div className="circle-in-2">
                                        <FaPhoneVolume
                                            color="var(--button-color)"
                                            size={20}
                                            className={`phone-volume ${show === 1 ? 'show-phone-volume' : ''}`}
                                        />
                                    </div>
                                    <div className="circle-in-2">
                                        <MdOutlinePhoneAndroid
                                            color="var(--button-color)"
                                            size={20}
                                            className={`phone-android ${
                                                show === 2 ? 'show-phone-android' : show === 3 && 'hidden-phone-android'
                                            }`}
                                        />
                                    </div>
                                    <div className="circle-in-2">
                                        <FaFacebookSquare
                                            color="var(--button-color)"
                                            size={20}
                                            className={`phone-android ${
                                                show === 3 ? 'show-phone-android' : show === 4 && 'hidden-phone-android'
                                            }`}
                                        />
                                    </div>
                                    <div className="circle-in-2">
                                        <FaFacebookF
                                            color="var(--button-color)"
                                            size={20}
                                            className={`phone-android ${
                                                show === 4 ? 'show-phone-android' : show === 0 && 'hidden-phone-android'
                                            }`}
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="animation-loang"></div>
                    </div>
                )}
            </div>
            <IoClose size={20} className="close" onClick={() => setClose(true)} />
        </div>
    );
};

export default ContactButton;
