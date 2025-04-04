import React from 'react';
import { FaPhoneAlt } from 'react-icons/fa';
import { IoTimeSharp } from 'react-icons/io5';
import { MdEmail } from 'react-icons/md';

const Hotline = () => {
    return (
        <div className="py-3 d-flex flex-column gap-2">
            <div className="d-flex align-items-center gap-1 link-down">
                <FaPhoneAlt />
                <p>01234567</p>
            </div>
            <div className="d-flex align-items-center gap-1 link-down">
                <IoTimeSharp />
                <p>Thời gian: 9h - 18h</p>
            </div>
            <div className="d-flex align-items-center gap-1 link-down">
                <MdEmail />
                <p>Email: abc@gmail.com</p>
            </div>
        </div>
    );
};

export default Hotline;
