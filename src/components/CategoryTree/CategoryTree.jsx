import React, { memo, useCallback, useState } from 'react';
import Category from '../Category/Category';
import { Link, useNavigate } from 'react-router-dom';

const CategoryTree = ({ onMouseEnter, onMouseLeave, onClose }) => {
    const [showCate, setShowCate] = useState(false);
    const [sub, setSub] = useState([]);
    const navigate = useNavigate();

    const handleHover = useCallback((isHovering) => {
        setShowCate(isHovering);
    }, []);
    console.log(showCate);

    const handleClick = (slug, id, name) => {
        navigate(`/shop/${slug}/${id}`, { state: { name: name } });
    };

    return (
        <div onMouseEnter={onMouseEnter} onMouseLeave={onMouseLeave} className="cate-tree-div">
            <div className={`cate-tree ${showCate ? 'show-div' : 'hidden-div'}`}>
                <Category
                    onHover={handleHover}
                    subCategories={setSub}
                    mouseLeave={showCate}
                    onEvent={() => {
                        onClose(false);
                    }}
                />
                <div
                    onMouseEnter={() => setShowCate(true)}
                    onMouseLeave={() => setShowCate(false)}
                    className={`cate-child ${showCate ? 'show' : ''}`}
                >
                    <div className="subcate-div">
                        {sub.map((item) => (
                            <div key={item.id}>
                                <div
                                    style={{ cursor: 'pointer' }}
                                    onClick={() => {
                                        handleClick(item.slug, item.id, item.name);
                                        onClose(false);
                                    }}
                                    // to={`/shop/${item.slug}/${item.id}`}
                                    // state={{ from: 'sub', name: item.name }}
                                    // className="link-no-underline"
                                >
                                    <p>{item.name}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default memo(CategoryTree);
