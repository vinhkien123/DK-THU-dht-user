import { faAngleRight } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import React, { useEffect, useState } from 'react';
import ProductItem from '../ProductItem/ProductItem';
import Carousel from 'react-multi-carousel';
import 'react-multi-carousel/lib/styles.css';
import { getProductsByCategory } from '~/services/ProductService';
import { AxiosError } from 'axios';
import images from '~/assets/images';
import { responsive } from '~/utils/responsive';

const FlashSale = () => {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        const fetch = async () => {
            try {
                const data = await getProductsByCategory(5, 1, 3);
                setProducts(data);
            } catch (error) {
                if (error instanceof AxiosError) {
                    // message.error(error.response?.data.message);
                }
            }
        };
        fetch();
    }, []);

    return (
        <div className="flash-sale-div">
            <div className="header-sale">
                <div className="header-sale-left">
                    <div className="d-flex align-items-center gap-2">
                        <img src={images.fs_vang} style={{ height: '30px', width: 'auto' }} alt="" />
                        <h3>FLASH SALE</h3>
                    </div>
                    <div className="info-sale mt-4">
                        <p>Hiện tại chưa có sản phẩm flashsale nào!</p>
                    </div>
                </div>
                <div className="show-sale">
                    <b>Xem tất cả</b>
                    <FontAwesomeIcon icon={faAngleRight} />
                </div>
            </div>
            <div className="p-3">
                <h4>Gợi ý cho bạn</h4>
                <div className="carousel mt-2" style={{ zIndex: '9' }}>
                    <Carousel responsive={responsive(5, 3, 2)} swipeable={true} draggable={true} infinite={false}>
                        {products.map((item, index) => (
                            <ProductItem key={index} props={item} />
                        ))}
                    </Carousel>
                </div>
            </div>
        </div>
    );
};

export default FlashSale;
