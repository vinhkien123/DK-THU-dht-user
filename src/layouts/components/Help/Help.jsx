import React from 'react';
import { FaHome } from 'react-icons/fa';
import { IoSearch } from 'react-icons/io5';
import { useNavigate } from 'react-router-dom';
import { PiTelegramLogoDuotone } from 'react-icons/pi';

const Help = ({ onClose }) => {
    const navigate = useNavigate();

    const handleLink = (link) => {
        navigate(`${link}`);
        onClose();
    };

    const handleTele = () => {
        window.open('https://t.me/+CRf2l7ptlxozZGY1', '_blank');
    }

    return (
        <div className="py-3 d-flex flex-column gap-3">
            <div className="d-flex align-items-center gap-1 link-down">
                <IoSearch />
                <p>Tra cứu đơn hàng</p>
            </div>
            <div onClick={() => handleLink('/warranty-center')} className="d-flex align-items-center gap-1 link-down">
                <FaHome />
                <p>Trung tâm bảo hành</p>
            </div>
            <div onClick={() => handleTele()} className="d-flex align-items-center gap-1 link-down">
                <PiTelegramLogoDuotone />
                <p>Hỗ trợ kỹ thuật</p>
            </div>
        </div>
    );
};

export default Help;
