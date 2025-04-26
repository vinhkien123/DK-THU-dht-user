import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronDown } from '@fortawesome/free-solid-svg-icons';
import { API_CONFIG } from '~/configs/apiConfig';
import { useGetAll } from '~/hooks/useGetAll';
import { Link } from 'react-router-dom';
import Loading from '../Loading/Loading';

const FeaturedCategories = ({ title }) => {
    const [clicked, setClicked] = useState(false);

    const handleMore = () => {
        setClicked(true);
    };

    const { data: categories, isLoading } = useGetAll();

    // if (isLoading) {
    //    return <Loading />;
    // }

    const visibleList = clicked ? categories : categories?.slice(0, 10);

    return isLoading ? (
        <Loading />
    ) : (
        <div className="fetucate">
            {/* <h5>Danh mục nổi bật</h5> */}
            {title}
            <div className="fetucate-list">
                {visibleList.map((item) => (
                    <Link
                        key={item.id}
                        to={`/shop/${item.slug}/${item.id}`}
                        state={{ name: item.name }}
                        className="link-no-underline"
                    >
                        <div className="d-flex justify-content-center align-items-center">
                            <div className="fetucate-item">
                                {/* <div className='item-in'> */}
                                <img
                                    src={`${API_CONFIG.IMAGE_URL}/${item.img}`}
                                    alt=""
                                    className="img"
                                    // style={{ width: '50px', height: 'auto' }}
                                />
                                <p className="text-center mt-2" style={{ fontWeight: 500 }}>
                                    {item.name}
                                </p>
                                {/* </div> */}
                                {/* <div className="circle-div"></div> */}
                            </div>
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
