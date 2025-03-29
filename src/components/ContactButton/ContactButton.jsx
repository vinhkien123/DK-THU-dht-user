import React, { useEffect, useState } from 'react';
import { FaPhoneSquareAlt } from 'react-icons/fa';
import { FaPhoneVolume } from 'react-icons/fa';
import { MdOutlinePhoneAndroid } from 'react-icons/md';

const ContactButton = () => {
    // const list = ['call-now', 'phone1', 'phone2', 'fb1', 'fb2'];

    const [show, setShow] = useState(0);


    useEffect(() => {
        const interval = setInterval(() => {
            setShow((pre) => (pre + 1) % 8);
        }, 3000);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="contact-button-div">
            {show === 0 ? (
                <div className={`contact-inside call-now ${show === 0 ? '' : 'hidden-call'}`}>
                    <FaPhoneSquareAlt color="white" size={30} />
                    <b>Gọi ngay</b>
                </div>
            ) : show === 1 ? (
                <FaPhoneVolume color="white" size={30} />
            ) : show === 2 ? (
                <MdOutlinePhoneAndroid color="white" size={30} />
            ) : show === 3 ? (
                <FaPhoneSquareAlt color="white" size={30} />
            ) : (
                <FaPhoneSquareAlt color="white" size={30} />
            )}
            {/* <div className={`contact-inside phone ${show !== list[0] ? '' : 'hidden'}`}>
                <FaPhoneSquareAlt color="white" size={30} />
                <b>Gọi ngay</b>
            </div> */}
        </div>
    );
};

export default ContactButton;
