import React from 'react';
import images from '~/assets/images';
// import ProductItem from '../ProductItem/ProductItem'
// import { products } from '../../constants'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronRight } from '@fortawesome/free-solid-svg-icons';
import ProductItem from '../ProductItem/ProductItem';
import { products } from '~/constants';
import { useNavigate } from 'react-router-dom';

const ListCategory = () => {
    const navigate = useNavigate();

    const handleAll = () => {
        navigate(`/my-pham-lam-dep`);
    };
    return (
        <div className="list-cate-div pb-5">
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <h5>MỸ PHẨM VÀ LÀM ĐẸP</h5>
                <div style={{ cursor: 'pointer', margin: '5px 10px' }} onClick={handleAll}>
                    <span style={{ fontSize: '1.1rem', marginRight: '5px' }}>Xem tất cả</span>
                    <FontAwesomeIcon icon={faChevronRight} />
                </div>
            </div>

            <div className="list-cate-row">
                <div style={{ flex: 1 }}>
                    <img src={images.skincare} alt="" style={{ height: 'auto', width: '100%' }} />
                </div>
                <div className="list-product">
                    {products.slice(0, 4).map((item, index) => (
                        <div>
                            <ProductItem key={index} props={item} />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ListCategory;
