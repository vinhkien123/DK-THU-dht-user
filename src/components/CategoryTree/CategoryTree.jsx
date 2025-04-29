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
    console.log(sub);

    const handleClick = (slug, id, subId) => {
        console.log(subId);
        
        navigate(`/shop/${slug}/${id}/${subId}`);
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
                                        handleClick(item.slug, item.category_id, item.id);
                                        onClose(false);
                                    }}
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
