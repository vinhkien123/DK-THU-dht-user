import React from 'react';
import images from '~/assets/images';

const Signboard = () => {
    return (
        <div className="sign-div">
            <div className="sign-item">
                <img src={images.dichvu} alt="" />
                <p>Dịch vụ uy tín</p>
            </div>
            <div className="sign-item">
                <img src={images.doitra} alt="" />
                <p>Đổi trả trong 7 ngày</p>
            </div>
            <div className="sign-item">
                <img src={images.giaohang} alt="" />
                <p>Giao hàng toàn quốc</p>
            </div>
        </div>
    );
};

export default Signboard;
