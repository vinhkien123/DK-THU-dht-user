import React, { useEffect, useState } from 'react';
import { Row } from 'react-bootstrap';
import giare from '../../../assets/images/gia-re-moi-ngay.webp';
import { BsList } from 'react-icons/bs';
import images from '~/assets/images';

const HeaderMini = ({ onMouseEnter, onMouseLeave }) => {
    const [show, setShow] = useState(0);

    const texts = [
        'Tặng voucher giảm trực tiếp 30.000đ',
        'Tặng máy chạy bộ HTM-509',
        'Tặng 10kg túi hút chân không mặt trơn B1D',
    ];

    useEffect(() => {
        const interval = setInterval(() => {
            setShow((pre) => (pre + 1) % texts.length);
        }, 3000);

        return () => clearInterval(interval);
    }, []);

    return (
        <div
            style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                // padding: '10px',
                height: '50px',
                backgroundColor: 'white',
                // boxShadow: '-1px 0 5px rgba(0, 0, 0, 0.2)',
            }}
        >
            <div
                style={{
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    gap: '10px',
                    height: '100%',
                    cursor: 'pointer',
                }}
                onMouseEnter={onMouseEnter}
                onMouseLeave={onMouseLeave}
            >
                <BsList size={30} color="var(--primary)" className="icon-list" />
                <h5>Danh mục sản phẩm</h5>
            </div>
            <div className="d-flex align-items-center">
                <h5 style={{ fontWeight: 'bold' }}>KHUYẾN MÃI</h5>
                <img src={images.gift} alt="" style={{ transform: 'scale(0.5)' }} />
                <p className="ms-2">{texts[show]}</p>
            </div>
            <img src={giare} alt="" />
        </div>
    );
};

export default HeaderMini;
