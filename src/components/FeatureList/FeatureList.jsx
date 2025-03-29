import React from 'react';
import img1 from '~/assets/images/flash-sale.svg';
import img2 from '~/assets/images/giam-gia.svg';
import img3 from '~/assets/images/trang-chu-2.webp';
import img4 from '~/assets/images/qua-tang.svg';
import img5 from '~/assets/images/logo-023-1024x285-1-e1741311970190.webp';
import img6 from '~/assets/images/kbank.svg';
import img7 from '~/assets/images/home-credit-a.svg';
import img8 from '~/assets/images/tivi.svg';

const FeatureList = () => {
    const listFeature = [
        { img: img1, name: 'Săn Flash Sale' },
        { img: img2, name: 'Voucher giảm giá' },
        { img: img3, name: 'Sự kiện HOT' },
        { img: img4, name: 'Nhận quà tặng' },
        { img: img5, name: 'Dịch vụ ưu đãi' },
        { img: img6, name: 'Không trả trước, lãi suất 0%' },
        { img: img7, name: 'Trả góp 0%, Giảm tới 300K*' },
        { img: img8, name: 'Điện máy ưu đãi' },
    ];
    return (
        <div className="feature-list mt-4">
            {listFeature.map((item, index) => (
                <div key={index} className="feature-item">
                    <img src={item.img} alt="" />
                    <p className="mt-1">{item.name}</p>
                </div>
            ))}
        </div>
    );
};

export default FeatureList;
