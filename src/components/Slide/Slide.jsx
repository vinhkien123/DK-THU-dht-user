import React, { useEffect } from 'react';
import { Carousel } from 'react-bootstrap';
import { API_CONFIG } from '~/configs/apiConfig';

const Slide = ({ banners }) => {
    // console.log(banners);
    useEffect(() => {
        console.log('Images:', banners);
    }, [banners]);

    return (
        <Carousel>
            {banners?.map((img, index) => (
                <Carousel.Item key={index}>
                    <img
                        src={`${API_CONFIG.IMAGE_URL}/${img}`}
                        alt=""
                        // style={{ width: '100%', height: '445px', objectFit: 'cover' }}
                        className="img-slise"
                    />
                </Carousel.Item>
            ))}
        </Carousel>
    );
};

export default Slide;
