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
import ImageCarousel from '~/components/ImageCarousel/ImageCarousel';
import AboutUs from '~/components/AboutUs/AboutUs';
import SupportList from '~/components/SupportList/SupportList';
import ContactInfo from '~/components/ContactInfo/ContactInfo';

const HomePage = () => {
    const [isVisible, setIsVisible] = useState(true);
    // console.log(isVisible);
    const { data: categories, isLoading } = useGetAll();
    const viewedItems = useSelector((state) => state.viewed.viewedItems);
    const [selectMenu, setSelectMenu] = useState(0);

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
                    <ImageCarousel banners={banners} />
                </div>
            </div>
            <div className="main-home-small">
                <ImageCarousel banners={banners} />
            </div>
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
            <div ref={refSale} style={{ minHeight: '100px' }}>
                {viewSale && (
                    <div className="motion">
                        <FlashSale />
                    </div>
                )}
            </div>
            <div ref={refListCate} style={{ minHeight: '200px' }}>
                {viewListCate &&
                    categories &&
                    categories.map((item) => (
                        <div className="motion" key={item.id}>
                            <ListCategory categoryId={item.id} categoryName={item.name} categorySlug={item.slug} />
                        </div>
                    ))}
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
            <div ref={refNews} className='mt-3' style={{ minHeight: '200px' }}>
                {viewNews && (
                    <div className="motion">
                        <ListNews />
                    </div>
                )}
            </div>
            <div ref={refNews} style={{ minHeight: '200px' }}>
                {viewNews && (
                    <div className="motion discover common-div">
                        <h4>
                            <b>KHÁM PHÁ THÊM</b>
                        </h4>
                        <div className="list-menu">
                            <p onClick={() => setSelectMenu(0)} className={selectMenu === 0 && 'select'}>
                                Về chúng tôi
                            </p>
                            <p onClick={() => setSelectMenu(1)} className={selectMenu === 1 && 'select'}>
                                Hỗ trợ khách hàng
                            </p>
                            <p onClick={() => setSelectMenu(2)} className={selectMenu === 2 && 'select'}>
                                Liên hệ
                            </p>
                        </div>
                        <div style={{ width: '100%', marginTop: '20px' }}>
                            {[AboutUs, SupportList, ContactInfo].map((Component, index) =>
                                index === selectMenu ? <Component key={index} /> : null,
                            )}
                        </div>
                    </div>
                )}
            </div>
            {/* <ListCategory /> */}
        </div>
    );
};

export default memo(HomePage);
