// import { faChevronRight } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useQuery } from '@tanstack/react-query';
import React from 'react';
import { getAllNews } from '~/services/NewsServices';
import NewsItem from '../NewsItem/NewsItem';
// import { responsive } from '~/utils/responsive';
import Carousel from 'react-multi-carousel';
import 'react-multi-carousel/lib/styles.css';
import GeneralList from '../GeneralList/GeneralList';

const ListNews = () => {
    // const handleAll = () => {};

    const { data: allNews } = useQuery({
        queryKey: ['allNews'],
        queryFn: () => getAllNews(3, 1),
    });

    return (
        allNews && (
            <GeneralList title={<h5>TIN TỨC</h5>}>
                {allNews.array.map((item) => (
                    <NewsItem key={item.id} props={item} />
                ))}
            </GeneralList>
        )
    );
};

export default ListNews;
