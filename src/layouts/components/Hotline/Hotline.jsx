import React from 'react';
import { FaPhoneAlt } from 'react-icons/fa';
import { IoTimeSharp } from 'react-icons/io5';
import { MdEmail } from 'react-icons/md';
import { infoConfig } from '~/configs/infoConfig';

const Hotline = () => {
    return (
        <div className="py-3 d-flex flex-column gap-3">
            <div className="d-flex align-items-center gap-1" style={{ color: 'gray' }}>
                <FaPhoneAlt />
                <p>{infoConfig.hotline}</p>
            </div>
            <div className="d-flex align-items-center gap-1" style={{ color: 'gray' }}>
                <IoTimeSharp />
                <p>Thời gian: {infoConfig.openingTime}</p>
            </div>
            <div className="d-flex align-items-center gap-1" style={{ color: 'gray' }}>
                <MdEmail />
                <p style={{ whiteSpace: 'wrap' }}>Email: {infoConfig.email}</p>
            </div>
        </div>
    );
};

export default Hotline;
