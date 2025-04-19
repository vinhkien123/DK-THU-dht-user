
import React from 'react';
import Carousel from 'react-multi-carousel';
import 'react-multi-carousel/lib/styles.css';
import { getProductFlashsale } from '~/services/ProductService';
import images from '~/assets/images';
import { responsive } from '~/utils/responsive';
import { useQuery } from '@tanstack/react-query';
import ProductItemFlashsale from '../ProductItemFlashsale/ProductItemFlashsale';

const FlashSale = () => {
    // const [products, setProducts] = useState([]);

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
