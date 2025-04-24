import React, { useEffect, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronRight } from '@fortawesome/free-solid-svg-icons';
import ProductItem from '../ProductItem/ProductItem';
import { useNavigate } from 'react-router-dom';
import { getProductsByCategory } from '~/services/ProductService';
import { AxiosError } from 'axios';

const ListCategory = ({ categoryId, categoryName, categorySlug }) => {
    const navigate = useNavigate();
    const [number, setNumber] = useState(5);
    const [products, setProducts] = useState([]);
    // console.log(products);

    useEffect(() => {
        const fetch = async () => {
            try {
                const data = await getProductsByCategory(5, 1, categoryId);
                setProducts(data.array);
            } catch (error) {
                if (error instanceof AxiosError) {
                    // message.error(error.response?.data.message);
                }
            }
        };
        fetch();
    }, [number, categoryId]);

    useEffect(() => {
        const handleResize = () => {
            let widthDiv = document.documentElement.offsetWidth;
            let limit = widthDiv >= 1024 ? 5 : widthDiv >= 740 ? 3 : 2;
            setNumber(limit);
        };

        handleResize();
        window.addEventListener('resize', handleResize);

        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const handleAll = () => {
        navigate(`/shop/${categorySlug}/${categoryId}`);
    };

    return (
        <div className="list-cate-div pb-5">
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <h5>{categoryName.toUpperCase()}</h5>
                <div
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
                </div>
            </div>

            <div className="list-cate-row">
                {/* <div style={{ flex: 1 }}>
                    <img src={images.skincare} alt="" style={{ height: 'auto', width: '100%' }} />
                </div> */}
                <div
                    className="list-product"
                    style={{ display: 'grid', gridTemplateColumns: `repeat(${number}, 1fr)` }}
                >
                    {products.slice(0, number).map((item) => (
                        <div key={item.id}>
                            <ProductItem props={item} />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ListCategory;
