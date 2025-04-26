import React from 'react';
import { FaHome, FaLightbulb, FaQuestionCircle } from 'react-icons/fa';
import { IoSearch } from 'react-icons/io5';
import { useNavigate } from 'react-router-dom';

const Help = ({ onClose }) => {
    const navigate = useNavigate();

    const handleLink = (link) => {
        navigate(`${link}`);
        onClose();
    };

    return (
        <div className="py-3 d-flex flex-column gap-2">
            <div className="d-flex align-items-center gap-1 link-down">
                <IoSearch />
                <p>Tra cứu đơn hàng</p>
            </div>
            <div onClick={() => handleLink('/warranty-center')} className="d-flex align-items-center gap-1 link-down">
                <FaHome />
                <p>Trung tâm bảo hành</p>
            </div>
            <div
                onClick={() => handleLink('/installment-consultation')}
                className="d-flex align-items-center gap-1 link-down"
            >
                <FaQuestionCircle />
                <p>Tư vấn trả góp</p>
            </div>
            <div className="d-flex align-items-center gap-1 link-down">
                <FaLightbulb />
                <p>Kinh nghiệm cho vay</p>
            </div>
        </div>
    );
};

export default Help;
