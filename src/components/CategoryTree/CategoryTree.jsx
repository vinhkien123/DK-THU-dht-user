import React, { memo, useCallback, useState } from 'react';
import Category from '../Category/Category';
import { Link } from 'react-router-dom';

const CategoryTree = ({ onMouseEnter, onMouseLeave }) => {
    const [showCate, setShowCate] = useState(false);
    const [sub, setSub] = useState([]);

    const handleHover = useCallback((isHovering) => {
        setShowCate(isHovering);
    }, []);

    return (
        <div onMouseEnter={onMouseEnter} onMouseLeave={onMouseLeave} className="cate-tree-div">
            <div className={`cate-tree ${showCate ? 'show-div' : 'hidden-div'}`}>
                <Category onHover={handleHover} subCategories={setSub} mouseLeave={showCate} />
                <div
                    onMouseEnter={() => setShowCate(true)}
                    onMouseLeave={() => setShowCate(false)}
                    className={`cate-child ${showCate ? 'show' : ''}`}
                >
                    <div className="subcate-div">
                        {sub.map((item) => (
                            <div key={item.id}>
                                <Link
                                    to={`/shop/${item.slug}/${item.id}`}
                                    state={{ from: 'sub', name: item.name }}
                                    className="link-no-underline"
                                >
                                    <p>{item.name}</p>
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default memo(CategoryTree);
