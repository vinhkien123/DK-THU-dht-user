import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronDown } from '@fortawesome/free-solid-svg-icons';
import { getAllCategory } from '~/services/CategoryService';
import { API_CONFIG } from '~/configs/apiConfig';
import { useGetAll } from '~/hooks/useGetAll';
import { Link } from 'react-router-dom';

const FeaturedCategories = () => {
    const [clicked, setClicked] = useState(false);

    const handleMore = () => {
        setClicked(true);
    };

    const { data: categories } = useGetAll(getAllCategory);

    const visibleList = clicked ? categories : categories.slice(0, 10);

    return (
        <div className="fetucate mt-4">
            <h5>Danh mục nổi bật</h5>
            <div className="fetucate-list mt-4">
                {visibleList.map((item, index) => (
                    <Link to={`/${item.slug}`} className="link-no-underline">
                        <div key={index} className="fetucate-item">
                            <img
                                src={`${API_CONFIG.IMAGE_URL}/${item.img}`}
                                alt=""
                                style={{ width: '50px', height: 'auto' }}
                            />
                            <p className="text-center mt-2" style={{ fontSize: '1.2rem' }}>
                                {item.name}
                            </p>
                        </div>
                    </Link>
                ))}
            </div>
            {categories.length > 10 && (
                <div className="see-more" onClick={handleMore}>
                    {!clicked ? (
                        <>
                            <p>Xem thêm chuyên mục</p>
                            <FontAwesomeIcon icon={faChevronDown} size="xs" />
                        </>
                    ) : (
                        <p>Hết!</p>
                    )}
                </div>
            )}
        </div>
    );
};

export default FeaturedCategories;
