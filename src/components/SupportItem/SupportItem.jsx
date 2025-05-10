import React from 'react';
import { useNavigate } from 'react-router-dom';
import images from '~/assets/images';

const SupportItem = () => {
    const navigate = useNavigate();

    const handleClick = () => {
        navigate('/support');
    };

    return (
        <div className="support-item" onClick={() => handleClick()}>
            <img src={images.sanpham4} alt="" />
            <p className="title">Chính sách và điều khoản sử dụng</p>
        </div>
    );
};

export default SupportItem;
