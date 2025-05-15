import React, { useState } from 'react';
import images from '~/assets/images';
import { infoConfig } from '~/configs/infoConfig';
import { showToast } from '~/utils/showToast';
import { successToast } from '~/utils/successToast';

const SubscribeForm = () => {
    const [email, setEmail] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (email === '') {
            showToast('Vui lòng nhập email', 'error');
        } else {
            successToast('Đăng ký thành công!');
            setEmail('');
        }
    };

    return (
        <div className="grid wide">
            <div className="subcribe-form">
                <div className="text">
                    <h4>
                        <b>ĐĂNG KÝ NHẬN TIN TỪ {infoConfig.shortName.toUpperCase()}</b>
                    </h4>
                    <p>Nhận thông tin sản phẩm mới nhất cùng với các sự kiện đặc biệt.</p>
                </div>
                <img className="img1" src={images.logowhite} alt="" />
                <img className="img2" src={images.logo} alt="" />
                {/* <img className="img3" src={images.cogai} alt="" /> */}
                <div className="sub-input-div">
                    <form onSubmit={handleSubmit}>
                        <div className="input-sub">
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="input-decor"
                                placeholder="Nhập địa chỉ email"
                            />
                        </div>
                        <div className="button-div">
                            <button className="button-sub" type="submit">
                                <b>Đăng ký</b>
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default SubscribeForm;
