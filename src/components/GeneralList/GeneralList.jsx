import React, { Children } from 'react';
import Carousel from 'react-multi-carousel';
import { responsive } from '~/utils/responsive';

const GeneralList = ({ children, title }) => {
    return (
        <div className="list-cate-div motion">
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                {title}
                {/* <div style={{ cursor: 'pointer', margin: '5px 10px' }} onClick={handleAll}>
                    <span style={{ fontSize: '1.1rem', marginRight: '5px' }}>Xem tất cả</span>
                    <FontAwesomeIcon icon={faChevronRight} />
                </div> */}
            </div>
            <div className="list-cate-row">
                <div className="list-news">
                    <div className="carousel" style={{ zIndex: '9' }}>
                        {/* {allNews && ( */}
                        <Carousel
                            responsive={responsive(3, 2, 1)}
                            swipeable={true}
                            draggable={true}
                            infinite={false}
                            autoPlay
                        >
                            {children}
                            {/* {allNews.array.map((item) => (
                                    <NewsItem key={item.id} props={item} />
                                ))} */}
                        </Carousel>
                        {/* )} */}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default GeneralList;
