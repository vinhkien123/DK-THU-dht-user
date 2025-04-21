import React, { useEffect, useRef, useState } from 'react';
import Carousel from 'react-multi-carousel';
import 'react-multi-carousel/lib/styles.css';
import { getProductFlashsale } from '~/services/ProductService';
import images from '~/assets/images';
import { responsive } from '~/utils/responsive';
import { useQuery } from '@tanstack/react-query';
import ProductItemFlashsale from '../ProductItemFlashsale/ProductItemFlashsale';
import dayjs from 'dayjs';

const FlashSale = () => {
    // const [products, setProducts] = useState([]);

    const now = dayjs();
    const hours = useRef(23 - now.hour());
    const minutes = useRef(59 - now.minute());
    const seconds = useRef(59 - now.second());

    const [countdown, setCountdown] = useState(hours.current * 60 * 60 + minutes.current * 60 + seconds.current);

    useEffect(() => {
        const timer = setInterval(() => {
            setCountdown((pre) => pre - 1);
        }, 1000);

        return () => clearInterval(timer);
    }, []);
    const { data: flashsale, isLoading } = useQuery({
        queryKey: ['flashsale'],
        queryFn: getProductFlashsale,
    });

    if (isLoading) {
        return null;
    }

    return (
        <div className="flash-sale-div">
            <div className="header-sale">
                <div className="header-sale-left">
                    <div className="d-flex align-items-center gap-2 mb-3">
                        <img src={images.fs_vang} style={{ height: '30px', width: 'auto' }} alt="" />
                        <h3>FLASH SALE</h3>
                        <div className="d-flex gap-1 ms-2">
                            <b className="time-item">{String(Math.floor(countdown / 3600)).padStart(2, '0')}</b>
                            <b className="time-item">{String(Math.floor((countdown % 3600) / 60)).padStart(2, '0')}</b>
                            <b className="time-item">{String(countdown % 60).padStart(2, '0')}</b>
                            {/* <div className='time-test-div'>
                                <div
                                    className={`time-test time-${
                                        (countdown % 60) % (Math.floor((countdown % 60) / 10) * 10)
                                    }`}
                                >
                                    {console.log((countdown % 60) % Math.floor((countdown % 60) / 10))}
                                    <b>0</b>
                                    <b>1</b>
                                    <b>2</b>
                                    <b>3</b>
                                    <b>4</b>
                                    <b>5</b>
                                    <b>6</b>
                                    <b>7</b>
                                    <b>8</b>
                                    <b>9</b>
                                </div>
                            </div> */}
                        </div>
                    </div>
                    {flashsale && flashsale.length === 0 ? (
                        <div className="info-sale mt-4">
                            <p>Hiện tại chưa có sản phẩm flashsale nào!</p>
                        </div>
                    ) : (
                        // <div className="list-flash-product">
                        //     {flashsale.map((item) => (
                        //         <ProductItem props={item} />
                        //     ))}
                        //     </div>
                        <div className="carousel" style={{ zIndex: '9' }}>
                            <Carousel
                                responsive={responsive(5, 3, 2)}
                                swipeable={true}
                                draggable={true}
                                infinite={false}
                            >
                                {flashsale.map((item) => (
                                    <ProductItemFlashsale key={item.id} props={item} />
                                ))}
                            </Carousel>
                        </div>
                    )}
                </div>
            </div>
            {/* <div className="p-3">
                <h4>Gợi ý cho bạn</h4>
                <div className="carousel mt-2" style={{ zIndex: '9' }}>
                    <Carousel responsive={responsive(5, 3, 2)} swipeable={true} draggable={true} infinite={false}>
                        {products.map((item, index) => (
                            <ProductItem key={index} props={item} />
                        ))}
                    </Carousel>
                </div>
            </div> */}
        </div>
    );
};

export default FlashSale;
