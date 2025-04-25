import React from 'react';
import { FaPhoneAlt } from 'react-icons/fa';
import { IoTimeSharp } from 'react-icons/io5';
import { MdEmail } from 'react-icons/md';
import { infoConfig } from '~/configs/infoConfig';

const Hotline = () => {
    return (
        <div className="py-3 d-flex flex-column gap-2">
            <div className="d-flex align-items-center gap-1 link-down">
                <FaPhoneAlt />
                <p>{infoConfig.phone}</p>
            </div>
            <div className="d-flex align-items-center gap-1 link-down">
                <IoTimeSharp />
                <p>Thời gian: {infoConfig.openingTime}</p>
            </div>
            <div className="d-flex align-items-center gap-1 link-down">
                <MdEmail />
                <p>Email: {infoConfig.email}</p>
            </div>
        </div>
    );
};

export default Hotline;
