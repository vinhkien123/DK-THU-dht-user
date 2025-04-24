import React from 'react';
import { FaHome, FaLightbulb, FaQuestionCircle } from 'react-icons/fa';
import { IoSearch } from 'react-icons/io5';
import { Link } from 'react-router-dom';

const Help = () => {
    return (
        <div className="py-3 d-flex flex-column gap-2">
            <Link className="d-flex align-items-center gap-1 link-down">
                <IoSearch />
                <p>Tra cứu đơn hàng</p>
            </Link>
            <Link to={'/warranty-center'} className="d-flex align-items-center gap-1 link-down">
                <FaHome />
                <p>Trung tâm bảo hành</p>
            </Link>
            <Link to={'/installment-consultation'} className="d-flex align-items-center gap-1 link-down">
                <FaQuestionCircle />
                <p>Tư vấn trả góp</p>
            </Link>
            <Link className="d-flex align-items-center gap-1 link-down">
                <FaLightbulb />
                <p>Kinh nghiệm cho vay</p>
            </Link>
        </div>
    );
};

export default Help;
