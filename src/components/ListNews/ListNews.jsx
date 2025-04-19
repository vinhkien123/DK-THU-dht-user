// import { faChevronRight } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useQuery } from '@tanstack/react-query';
import React from 'react';
import { getAllNews } from '~/services/NewsServices';
import NewsItem from '../NewsItem/NewsItem';
import { responsive } from '~/utils/responsive';
import Carousel from 'react-multi-carousel';
import 'react-multi-carousel/lib/styles.css';

const ListNews = () => {
    // const handleAll = () => {};

    const { data: allNews } = useQuery({
        queryKey: ['allNews'],
        queryFn: () => getAllNews(3, 1),
    });

    return (
        <div className="list-cate-div mt-3">
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <h5>TIN TỨC</h5>
                {/* <div style={{ cursor: 'pointer', margin: '5px 10px' }} onClick={handleAll}>
                    <span style={{ fontSize: '1.1rem', marginRight: '5px' }}>Xem tất cả</span>
                    <FontAwesomeIcon icon={faChevronRight} />
                </div> */}
            </div>
            <div className="list-cate-row">
                <div className="list-news">
                    <div className="carousel" style={{ zIndex: '9' }}>
                        {allNews && (
                            <Carousel
                                responsive={responsive(3, 2, 1)}
                                swipeable={true}
                                draggable={true}
                                infinite={false}
                            >
                                {allNews.array.map((item) => (
                                    <NewsItem key={item.id} props={item} />
                                ))}
                            </Carousel>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ListNews;
