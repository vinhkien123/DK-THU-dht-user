import React, { memo, useEffect, useState } from 'react';
import Slide from '../../components/Slide/Slide';
import FeatureList from '../../components/FeatureList/FeatureList';
import FeaturedCategories from '../../components/FeaturedCategories/FeaturedCategories';
import FlashSale from '../../components/FlashSale/FlashSale';
import ListCategory from '../../components/ListCategory/ListCategory';
import CategoryTree from '~/components/CategoryTree/CategoryTree';
import { useGetAll } from '~/hooks/useGetAll';
import Viewed from '~/components/Viewed/Viewed';
import Loading from '~/components/Loading/Loading';
import { useQuery } from '@tanstack/react-query';
import { getBanners } from '~/services/BannersServices';
import { API_CONFIG } from '~/configs/apiConfig';
import ListNews from '~/components/ListNews/ListNews';
import { useSelector } from 'react-redux';
import ThuNghiem from '~/components/ThuNghiem/ThuNghiem';
import images from '~/assets/images';
import { useInView } from 'react-intersection-observer';

const HomePage = () => {
    const [isVisible, setIsVisible] = useState(true);
    // console.log(isVisible);
    const { data: categories, isLoading } = useGetAll();
    const viewedItems = useSelector((state) => state.viewed.viewedItems);

    const { data: banners, isLoading: isLoadingBanners } = useQuery({
        queryKey: ['banners'],
        queryFn: getBanners,
    });
    const { ref: refSale, inView: viewSale } = useInView({
        threshold: 0.4,
        triggerOnce: true,
    });
    const { ref: refNews, inView: viewNews } = useInView({
        threshold: 0.4,
        triggerOnce: true,
    });
    const { ref: refListCate, inView: viewListCate } = useInView({ threshold: 0.4, triggerOnce: true });
    const { ref: refViewed, inView: viewViewd } = useInView({ threshold: 0.4, triggerOnce: true });
    const { ref: refFetuCate, inView: viewFetuCate } = useInView({ threshold: 0.4, triggerOnce: true });

    useEffect(() => {
        const toggleVisibility = () => {
            setIsVisible(window.scrollY < 300);
            // if (window.scrollY === 0) setIsVisible(false);
        };

        window.addEventListener('scroll', toggleVisibility);
        return () => window.removeEventListener('scroll', toggleVisibility);
    }, []);

    if (isLoadingBanners || isLoading) {
        return <Loading />;
    }

    // console.log(banners.homepageArrayBanner);

    return (
        <div className="motion" style={{ display: 'flex', flexDirection: 'column' }}>
            <div className="main-home">
                <div style={{ display: isVisible ? 'block' : 'none' }}>
                    <CategoryTree />
                </div>

                <div style={{ marginLeft: '250px', height: '545px' }}>
                    <div
                        style={{
                            display: 'flex',
                            flexDirection: 'column',
                            // justifyContent: 'space-between',
                            gap: '5px',
                            height: '100%',
                        }}
                    >
                        <div style={{ display: 'flex', gap: 5 }}>
                            <div style={{ flex: '3', width: '75%' }}>
                                {banners && <Slide banners={banners.homepageArrayBanner} />}
                            </div>

                            <div style={{ flex: '1', display: 'flex', flexDirection: 'column', gap: 5 }}>
                                <div className="light-blink" style={{ width: '100%', height: '50%' }}>
                                    <img
                                        className=""
                                        src={`${API_CONFIG.IMAGE_URL}/${banners?.homepageImg1}`}
                                        alt=""
                                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                    />
                                </div>
                                <div className="light-blink" style={{ width: '100%', height: '50%' }}>
                                    <img
                                        className="thinghiemthoi"
                                        src={`${API_CONFIG.IMAGE_URL}/${banners?.homepageImg2}`}
                                        alt=""
                                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                    />
                                </div>
                            </div>
                        </div>
                        <div style={{ display: 'flex', gap: 5 }}>
                            {[banners?.homepageImg3, banners?.homepageImg4, banners?.homepageImg5].map((img, index) => (
                                <div
                                    key={index}
                                    className="light-blink"
                                    style={{ width: '100%', height: '95px', flex: 1 }}
                                >
                                    <div>
                                        <img
                                            src={`${API_CONFIG.IMAGE_URL}/${img}`}
                                            alt=""
                                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
            <div className="main-home-small">{banners && <Slide banners={banners.homepageArrayBanner} />}</div>
            <FeatureList />
            {/* <ThuNghiem /> */}
            <div ref={refFetuCate} style={{ minHeight: '100px' }}>
                {viewFetuCate && (
                    <div className="common-div">
                        <FeaturedCategories
                            title={
                                <div className="d-flex align-items-end gap-2 mb-3">
                                    <div className="fire-ani">
                                        <img src={images.fire} alt="" />
                                    </div>
                                    <h5 style={{ color: 'var(--primary)', fontWeight: 600 }}>Danh mục nổi bật</h5>
                                </div>
                            }
                        />
                    </div>
                )}
            </div>
            <div ref={refSale} style={{ minHeight: '200px' }}>
                {viewSale && (
                    <div className="motion">
                        <FlashSale />
                    </div>
                )}
            </div>
            {viewedItems.length > 0 && (
                <div ref={refViewed} style={{ minHeight: '200px' }}>
                    {viewViewd && (
                        <div className="motion">
                            <Viewed viewedItems={viewedItems} amount={5} />
                        </div>
                    )}
                </div>
            )}
            <div ref={refListCate} style={{ minHeight: '200px' }}>
                {viewListCate &&
                    categories &&
                    categories.map((item) => (
                        <div className="motion">
                            <ListCategory
                                key={item.id}
                                categoryId={item.id}
                                categoryName={item.name}
                                categorySlug={item.slug}
                            />
                        </div>
                    ))}
            </div>
            <div ref={refNews} style={{ minHeight: '200px' }}>
                {viewNews && (
                    <div className="motion">
                        <ListNews />
                    </div>
                )}
            </div>
            {/* <ListCategory /> */}
        </div>
    );
};

export default memo(HomePage);
