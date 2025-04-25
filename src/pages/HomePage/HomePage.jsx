import React, { useEffect, useState } from 'react';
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

const HomePage = () => {
    const [isVisible, setIsVisible] = useState(true);
    // console.log(isVisible);
    const { data: categories, isLoading } = useGetAll();
    const viewedItems = useSelector((state) => state.viewed.viewedItems);

    const { data: banners, isLoading: isLoadingBanners } = useQuery({
        queryKey: ['banners'],
        queryFn: getBanners,
    });

    useEffect(() => {
        const toggleVisibility = () => {
            setIsVisible(window.scrollY < 300);
            // if (window.scrollY === 0) setIsVisible(false);
        };

        window.addEventListener('scroll', toggleVisibility);
        return () => window.removeEventListener('scroll', toggleVisibility);
    }, []);

    if (isLoadingBanners) {
        return null;
    }

    // console.log(banners.homepageArrayBanner);

    return (
        <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div className="main-home">
                <div>{isVisible && <CategoryTree />}</div>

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
                            <div style={{ flex: '3' }}>
                                {banners && <Slide banners={banners.homepageArrayBanner} />}
                            </div>

                            <div style={{ flex: '1', display: 'flex', flexDirection: 'column', gap: 5 }}>
                                <img
                                    src={`${API_CONFIG.IMAGE_URL}/${banners?.homepageImg1}`}
                                    alt=""
                                    style={{ width: '100%', height: '50%', objectFit: 'cover' }}
                                />
                                <img
                                    src={`${API_CONFIG.IMAGE_URL}/${banners?.homepageImg2}`}
                                    alt=""
                                    style={{ width: '100%', height: '50%', objectFit: 'cover' }}
                                />
                            </div>
                        </div>
                        <div style={{ display: 'flex', gap: 5 }}>
                            {[banners?.homepageImg3, banners?.homepageImg4, banners?.homepageImg5].map((img, index) => (
                                <div key={index} style={{ flex: 1 }}>
                                    <img
                                        src={`${API_CONFIG.IMAGE_URL}/${img}`}
                                        alt=""
                                        style={{ width: '100%', height: '95px', objectFit: 'cover' }}
                                    />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
            <div className="main-home-small">{banners && <Slide banners={banners.homepageArrayBanner} />}</div>
            <FeatureList />
            {/* <ThuNghiem /> */}
            <div className="common-div">
                <FeaturedCategories title={<h5 className='mb-4'>Danh mục nổi bật</h5>} />
            </div>
            <FlashSale />
            {viewedItems.length > 0 && <Viewed viewedItems={viewedItems} amount={5} />}
            {isLoading ? (
                <Loading />
            ) : (
                categories?.map((item) => (
                    <ListCategory
                        categoryId={item.id}
                        categoryName={item.name}
                        categorySlug={item.slug}
                        key={item.id}
                    />
                ))
            )}
            <ListNews />
            {/* <ListCategory /> */}
        </div>
    );
};

export default HomePage;
