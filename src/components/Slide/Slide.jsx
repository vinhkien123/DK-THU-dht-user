import { Carousel } from 'antd';
import React from 'react';
// import { Carousel } from 'react-bootstrap';
import { API_CONFIG } from '~/configs/apiConfig';

const Slide = ({ banners }) => {
    const handleLink = (link) => {
        link !== '' && window.open(link, '_blank');
    };
    return (
        <Carousel autoplay arrows className="carousel">
            {banners?.map((img, index) => (
                // <Carousel.Item key={index}>
                <img
                    key={index}
                    src={`${API_CONFIG.IMAGE_URL}/${img.imgName}`}
                    alt=""
                    // style={{ width: '100%', height: '445px', objectFit: 'cover' }}
                    className="img-slise"
                    onClick={() => handleLink(img.link)}
                />
                // </Carousel.Item>
            ))}
        </Carousel>
    );
};

export default Slide;
