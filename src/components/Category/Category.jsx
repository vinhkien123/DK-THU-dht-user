import { AxiosError } from 'axios';
import React, { memo, useState } from 'react';
import { FaAngleRight, FaChevronRight } from 'react-icons/fa';
import { Link, useNavigate } from 'react-router-dom';
import { API_CONFIG } from '~/configs/apiConfig';
import { useGetAll } from '~/hooks/useGetAll';
import Loading from '../Loading/Loading';

const Category = ({ onHover, subCategories, mouseLeave, onEvent }) => {
    const { data: categories, isLoading } = useGetAll();
    const navigate = useNavigate();

    const [hover, setHover] = useState(null);

    const handleClick = (slug, id, name) => {
        navigate(`/shop/${slug}/${id}`, { state: { name: name } });
    };

    return (
        <div>
            <ul className="cate-list">
                {isLoading ? (
                    <Loading />
                ) : (
                    categories?.map((item, index) => (
                        <div
                            onClick={() => {
                                handleClick(item.slug, item.id, item.name);
                                onEvent();
                            }}
                            key={index}
                            // to={`/shop/${item.slug}/${item.id}`}
                            // state={{ name: item.name }}
                            // style={{ textDecoration: 'none' }}
                        >
                            <li
                                className={`cate-item ${hover === item.name && mouseLeave ? 'select' : ''}`}
                                onMouseEnter={() => {
                                    if (hover !== item.name) {
                                        setHover(item.name);
                                    }
                                    if (item.sub_categories.length > 0) {
                                        onHover(true);
                                        subCategories(item.sub_categories);
                                    }
                                }}
                                onMouseLeave={() => onHover(false)}
                            >
                                <div className="d-flex justify-content-between align-items-center">
                                    <div className="d-flex">
                                        <img
                                            src={`${API_CONFIG.IMAGE_URL}/${item.img}`}
                                            style={{ width: '20px' }}
                                            alt=""
                                        />
                                        <span className="ms-2">{item.name}</span>
                                    </div>
                                    {item.sub_categories.length > 0 && (
                                        <FaChevronRight className="icon" color="gray" size={10} />
                                    )}
                                </div>
                            </li>
                        </div>
                    ))
                )}
                <li className="cate-text">Xem tất cả chuyên mục</li>
            </ul>
        </div>
    );
};

export default memo(Category);
