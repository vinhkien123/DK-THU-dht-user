import React, { useEffect, useState } from 'react';
import Slide from '../../components/Slide/Slide';
import img1 from '../../assets/images/1-2.webp';
import img2 from '../../assets/images/2-2.webp';
import img3 from '../../assets/images/1-4.webp';
import img4 from '../../assets/images/2-3.webp';
import img5 from '../../assets/images/3-1.webp';
import FeatureList from '../../components/FeatureList/FeatureList';
import FeaturedCategories from '../../components/FeaturedCategories/FeaturedCategories';
import FlashSale from '../../components/FlashSale/FlashSale';
import ListCategory from '../../components/ListCategory/ListCategory';
import CategoryTree from '~/components/CategoryTree/CategoryTree';
import { useGetAll } from '~/hooks/useGetAll';
import Viewed from '~/components/Viewed/Viewed';
import Loading from '~/components/Loading/Loading';

const HomePage = () => {
    const [isVisible, setIsVisible] = useState(true);
    // console.log(isVisible);
    const { data: categories, isLoading } = useGetAll();

    useEffect(() => {
        const toggleVisibility = () => {
            setIsVisible(window.scrollY < 300);
            // if (window.scrollY === 0) setIsVisible(false);
        };

        window.addEventListener('scroll', toggleVisibility);
        return () => window.removeEventListener('scroll', toggleVisibility);
    }, []);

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
                                <Slide />
                            </div>

                            <div style={{ flex: '1', display: 'flex', flexDirection: 'column', gap: 5 }}>
                                <img src={img1} alt="" style={{ width: '100%', height: '50%', objectFit: 'cover' }} />
                                <img src={img2} alt="" style={{ width: '100%', height: '50%', objectFit: 'cover' }} />
                            </div>
                        </div>
                        <div style={{ display: 'flex', gap: 5 }}>
                            {[img3, img4, img5].map((img, index) => (
                                <div key={index} style={{ flex: 1 }}>
                                    <img
                                        src={img}
                                        alt=""
                                        style={{ width: '100%', height: 'auto', objectFit: 'cover' }}
                                    />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
            <div className="main-home-small">
                <Slide />
            </div>

            <FeatureList />
            <FeaturedCategories />
            <FlashSale />
            <Viewed />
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
            {/* <ListCategory /> */}
        </div>
    );
};

export default HomePage;
