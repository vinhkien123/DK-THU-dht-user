import React, { useCallback, useEffect, useRef, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
// import { faChevronDown } from '@fortawesome/free-solid-svg-icons';
import { API_CONFIG } from '~/configs/apiConfig';
import { useGetAll } from '~/hooks/useGetAll';
import { Link } from 'react-router-dom';
import Loading from '../Loading/Loading';
import 'swiper/css';

const FeaturedCategories = ({ title }) => {
    // const [clicked, setClicked] = useState(false);
    const listRef = useRef();
    const [on, setOn] = useState(true);

    // const handleMore = () => {
    //     setClicked(true);
    // };
    const [width, setWidth] = useState(0);

    const { data: categories, isLoading } = useGetAll();

    const divRef = useCallback((node) => {
        if (node) {
            const width = node.getBoundingClientRect().width;
            setWidth(width);
        }
    }, []);

    useEffect(() => {
        const el = listRef.current;
        if (!el) return;

        const handleScroll = () => {
            if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 1) {
                setOn(false);
            } else {
                setOn(true);
            }
        };
        // document.removeEventListener;
        el.addEventListener('scroll', handleScroll);

        return () => {
            el.removeEventListener('scroll', handleScroll);
        };
    }, [width]);

    // const visibleList = clicked ? categories : categories?.slice(0, 10);

    return isLoading ? (
        <Loading />
    ) : (
        <div className="fetucate" ref={divRef}>
            {title}
            <div className="fetucate-div">
                <div ref={listRef} className="fetucate-list" style={{ width: `${width !== 0 ? width - 20 : 0}px` }}>
                    {categories.map((item) => (
                        <Link to={`/shop/${item.slug}/${item.id}`} className="link-no-underline">
                            {/* <div className="d-flex justify-content-center align-items-center"> */}
                            <div className="fetucate-item" title={item.name}>
                                <div className="img-div">
                                    <img src={`${API_CONFIG.IMAGE_URL}/${item.img}`} alt="" className="img" />
                                </div>
                                <div className="title-p">
                                    <p className="text-center mt-1" style={{ fontWeight: 500 }}>
                                        {item.name}
                                    </p>
                                </div>
                            </div>
                            {/* </div> */}
                        </Link>
                    ))}
                    {on && <div className="light"></div>}
                </div>
            </div>
            {/* {categories.length > 10 && (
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
            )} */}
        </div>
    );
};

export default FeaturedCategories;
