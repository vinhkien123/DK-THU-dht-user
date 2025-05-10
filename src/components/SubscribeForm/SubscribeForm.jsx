import React from 'react';
import images from '~/assets/images';
import { infoConfig } from '~/configs/infoConfig';

const SubscribeForm = () => {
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
                    {/* <Form> */}
                    <div className="input-sub">
                        <input type="text" className="input-decor" placeholder="Nhập địa chỉ email" />
                    </div>
                    <div className="button-sub">
                        <b>Đăng ký</b>
                    </div>
                    {/* </Form> */}
                </div>
            </div>
        </div>
    );
};

export default SubscribeForm;
