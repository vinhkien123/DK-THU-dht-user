import React, { memo, useEffect, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
// import { faChevronRight } from '@fortawesome/free-solid-svg-icons';
import ProductItem from '../ProductItem/ProductItem';
import { useNavigate } from 'react-router-dom';
import { useResize } from '~/hooks/useResize';
import { useGetProducts } from '~/hooks/useGetProducts';

const ListCategory = ({ categoryId, categoryName, categorySlug }) => {
    const navigate = useNavigate();
    const [number, setNumber] = useState(5);
    const { widthDiv } = useResize();
    const { products } = useGetProducts({
        limit: 5,
        page: 1,
        id: categoryId,
    });

    useEffect(() => {
        let limit = widthDiv >= 1024 ? 5 : widthDiv >= 740 ? 3 : 2;
        setNumber(limit);
    }, [widthDiv]);

    const handleAll = () => {
        navigate(`/shop/${categorySlug}/${categoryId}`);
    };

    return (
        products?.total > 0 && (
            <div className="list-cate-div">
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <div>
                        <h5>{categoryName.toUpperCase()}</h5>
                    </div>
                    {/* <div
                        style={{
                            cursor: 'pointer',
                            margin: '5px 10px',
                            gap: '5px',
                            display: 'flex',
                            alignItems: 'center',
                            whiteSpace: 'nowrap',
                        }}
                        onClick={handleAll}
                    >
                        <span style={{ fontSize: '1.1rem' }}>Xem tất cả</span>
                        <FontAwesomeIcon icon={faChevronRight} />
                    </div> */}
                </div>

                <div className="list-cate-row">
                    {/* <div style={{ flex: 1 }}>
                    <img src={images.skincare} alt="" style={{ height: 'auto', width: '100%' }} />
                </div> */}
                    <div
                        className="list-product"
                        style={{ display: 'grid', gridTemplateColumns: `repeat(${number}, 1fr)`, gap: '10px' }}
                    >
                        {products?.array.slice(0, number).map((item) => (
                            <div key={item.id}>
                                <ProductItem props={item} />
                            </div>
                        ))}
                    </div>
                </div>
                <div className="see-all mt-4" onClick={handleAll}>
                    <div className="div-see">
                        <p>Xem tất cả</p>
                    </div>
                </div>
            </div>
        )
    );
};

export default memo(ListCategory);
