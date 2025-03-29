import React, { useEffect, useState } from 'react';
import { IoArrowUp } from 'react-icons/io5';

const ScrollTop = () => {
    const [isVisible, setIsVisible] = useState(false);

    const handleScrollTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    useEffect(() => {
        const toggleVisibility = () => {
            setIsVisible(window.scrollY > 200);
        };

        window.addEventListener('scroll', toggleVisibility);
        return () => window.removeEventListener('scroll', toggleVisibility);
    }, []);

    return (
        <div className={`scroll-top ${isVisible ? '' : 'hidden'}`} onClick={handleScrollTop}>
            <IoArrowUp size={30} color="white" className="icon-top" />
        </div>
    );
};

export default ScrollTop;
