import { useQuery } from '@tanstack/react-query';
import dayjs from 'dayjs';
import React, { useEffect, useRef } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import Loading from '~/components/Loading/Loading';
import { API_CONFIG } from '~/configs/apiConfig';
import { policy } from '~/constants';
import InformationLayout from '~/layouts/InformationLayout/InformationLayout';
import { getNews, getPolicy } from '~/services/NewsServices';

const NewPage = () => {
    const { id } = useParams();
    const contentRef = useRef();
    const location = useLocation();
    const isNews = location.pathname.startsWith('/news');
    const navigate = useNavigate()
    // console.log(location.pathname);

    const { data: news, isLoading } = useQuery({
        queryKey: ['news', id, location],
        queryFn: () =>
            isNews
                ? getNews(id, navigate)
                : getPolicy(policy[policy.findIndex((item) => item.link === location.pathname)]?.type, navigate),
    });

    useEffect(() => {
        if (!news?.content) return;

        const handleResize = () => {
            if (contentRef.current) {
                const imgs = contentRef.current.getElementsByTagName('img');
                Array.from(imgs).forEach((img) => {
                    const applyStyle = () => {
                        const screenWidth = document.documentElement.offsetWidth;

                        if (!img.dataset.originalWidth) {
                            img.dataset.originalWidth = img.getAttribute('width') || img.naturalWidth.toString();
                        }

                        const originalWidth = parseInt(img.dataset.originalWidth);

                        if (originalWidth >= 700 || screenWidth < 1024) {
                            img.setAttribute('width', '100%');
                            img.setAttribute('height', 'auto');
                        } else {
                            img.setAttribute('width', img.dataset.originalWidth);
                            img.removeAttribute('height');
                        }
                    };
                    console.log(img.getAttribute('width'));

                    if (img.complete) {
                        applyStyle();
                    } else {
                        img.addEventListener('load', applyStyle);
                    }
                });
            }
        };

        const timeoutId = setTimeout(handleResize, 0);
        window.addEventListener('resize', handleResize);

        return () => {
            clearTimeout(timeoutId);
            window.removeEventListener('resize', handleResize);
        };
    }, [news]);

    if (isLoading) {
        return <Loading />;
    }

    return (
        <InformationLayout>
            <div className="news-page motion">
                <h2>{news.title}</h2>
                {isNews && (
                    <i className="mt-3">
                        <b>Ngày đăng:</b> {dayjs(news.created_at).format('hh:mm')}{' '}
                        {dayjs(news.created_at).format('dddd, DD/MM/YYYY').charAt(0).toUpperCase() +
                            dayjs(news.created_at).format('dddd, DD/MM/YYYY').slice(1)}
                    </i>
                )}
                <h4 className="mt-5">{news.metadata.summary}</h4>
                <img
                    style={!isNews ? { order: -1, width: '100%', marginBottom: '20px' } : { marginTop: '20px' }}
                    src={`${API_CONFIG.IMAGE_URL}/${news.img}`}
                    // style={{ width: '80%', height: 'auto' }}
                    alt=""
                    className="img"
                />
                <div ref={contentRef} className="mt-5" dangerouslySetInnerHTML={{ __html: news.content }}></div>
            </div>
        </InformationLayout>
    );
};

export default NewPage;
