import React, { useState } from 'react';
import Category from '../../components/Category/Category';
import { BsList } from 'react-icons/bs';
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
import Subcategory from '~/components/Subcategory/Subcategory';

const HomePage = () => {
    const [showCate, setShowCate] = useState(false);

    return (
        <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div className="main-home">
                <div>
                    <Category onHover={setShowCate} />
                </div>

                <div style={{ flex: '4', position: 'relative' }}>
                    {showCate && (
                        <div className="show-cate-div">
                            <Subcategory />
                        </div>
                    )}
                    <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', height: '100%' }}>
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
            <ListCategory />
            <ListCategory />
        </div>
    );
};

export default HomePage;
