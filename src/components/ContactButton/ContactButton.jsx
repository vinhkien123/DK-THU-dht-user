import React, { useEffect, useState } from 'react';
import { FaFacebookF, FaPhoneSquareAlt } from 'react-icons/fa';
import { FaPhoneVolume } from 'react-icons/fa';
import { MdOutlinePhoneAndroid } from 'react-icons/md';
import { FaFacebookSquare } from 'react-icons/fa';

const ContactButton = () => {
    const [show, setShow] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setShow((pre) => (pre + 1) % 5);
        }, 2000);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="contact-button">
            <div className="contact-button-2">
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
        </div>
    );
};

export default ContactButton;
