import React from 'react';
import { API_CONFIG } from '~/configs/apiConfig';
import Slide from '../Slide/Slide';

const ImageCarousel = ({ banners }) => {
    const handleLink = (link) => {
        link !== '' && window.open(link, '_blank');
    };

    return (
        <div
            style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '5px',
                height: '100%',
            }}
            className="image-carousel"
        >
            <div style={{ display: 'flex', gap: 5 }}>
                <div style={{ flex: '3', width: '75%' }}>
                    {banners && <Slide banners={banners.homepageArrayBanner} />}
                </div>

                <div style={{ flex: '1', display: 'flex', flexDirection: 'column', gap: 5 }}>
                    <div className="light-blink" style={{ width: '100%', height: '50%' }}>
                        <img
                            src={`${API_CONFIG.IMAGE_URL}/${banners?.homepageImg1.imgName}`}
                            alt=""
                            style={{ width: '100%', height: '100%', objectFit: 'cover', cursor: 'pointer' }}
                            className="img-radius"
                            onClick={() => handleLink(banners?.homepageImg1.link)}
                        />
                    </div>
                    <div className="light-blink" style={{ width: '100%', height: '50%' }}>
                        <img
                            src={`${API_CONFIG.IMAGE_URL}/${banners?.homepageImg2.imgName}`}
                            alt=""
                            style={{ width: '100%', height: '100%', objectFit: 'cover', cursor: 'pointer' }}
                            className="img-radius"
                            onClick={() => handleLink(banners?.homepageImg2.link)}
                        />
                    </div>
                </div>
            </div>
            <div style={{ display: 'flex', gap: 5 }}>
                {[banners?.homepageImg3, banners?.homepageImg4, banners?.homepageImg5].map((img, index) => (
                    <div key={index} className="light-blink" style={{ width: '100%', flex: 1 }}>
                        <div>
                            <img
                                src={`${API_CONFIG.IMAGE_URL}/${img.imgName}`}
                                alt=""
                                style={{ width: '100%', height: '100%', objectFit: 'cover', cursor: 'pointer' }}
                                onClick={() => handleLink(img.link)}
                                className="img-radius"
                            />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ImageCarousel;
