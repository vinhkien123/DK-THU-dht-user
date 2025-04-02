import { faAngleRight, faChevronLeft, faChevronRight } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React, { useEffect, useState } from 'react'
import ProductItem from '../ProductItem/ProductItem'
import Carousel from 'react-multi-carousel'
import "react-multi-carousel/lib/styles.css";
import { products } from '~/constants'


const FlashSale = () => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [itemsPerView, setItemsPerView] = useState(5);

  const nextSlide = () => {
    if (currentIndex + itemsPerView < products.length) {
      setCurrentIndex(prev => prev + itemsPerView);
    }
  };

  const prevSlide = () => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - itemsPerView);
    }
  };

  useEffect(() => {
    const updateView = () => {
      setItemsPerView(window.innerWidth < 768 ? 3 : 5);
      setCurrentIndex(0);
    };

    updateView();
    window.addEventListener("resize", updateView);
    return () => window.removeEventListener("resize", updateView);
  }, []);

  return (
    <div className='flash-sale-div my-4'>
        <div className='header-sale'>
            <div className='header-sale-left'>
                <h3>FLASH SALE</h3>
                <div className='info-sale mt-4'>
                    <p>Hiện tại chưa có sản phẩm flashsale nào!</p>
                </div>
            </div>
            <div className='show-sale'>
                <b>Xem tất cả</b>
                <FontAwesomeIcon icon={faAngleRight} />
            </div>
        </div>
        <div className='p-3'>
            <h4>Gợi ý cho bạn</h4>
            <div className='carousel'>
                {/* <Carousel
                    responsive={responsive}
                    swipeable={true}
                    draggable={true}
                    // showDots={true}
                    infinite={false}
                    // partialVisbile={false}
                    // dotListClass="custom-dot-list-style"
                >
                    {products.map((item, index) => (
                        <ProductItem key={index} props={item} />
                    ))}
                </Carousel> */}
                    {currentIndex !== 0 && <div onClick={prevSlide} className='icon-slide' style={{left: '10px'}}>
                        <FontAwesomeIcon icon={faChevronLeft} />
                    </div>}
                    <div className='carousel-track'>
                        {products.map((item, index) => (
                            <div key={index} style={{
                                transform: `translateX(-${currentIndex * 100}%)`,
                                flex: `0 0 ${100 / itemsPerView}%`
                            }}>
                                <ProductItem key={index} props={item} />
                            </div>
                        ))}
                    </div>
                    {currentIndex + itemsPerView < products.length && <div onClick={nextSlide} className='icon-slide' style={{right: '10px'}}>
                        <FontAwesomeIcon icon={faChevronRight} />
                    </div>}
            </div>
        </div>
    </div>
  )
}

export default FlashSale
