import React, { useEffect, useRef } from 'react';
import images from '~/assets/images';

const ThuNghiem = () => {
    const img1Ref = useRef();
    const img2Ref = useRef();

    useEffect(() => {
        const handleScroll = () => {
            if (!img1Ref.current || !img2Ref.current) return;

            const scrollY = window.scrollY;

            if (scrollY > 200 && scrollY < 1000) {
                const vh = window.innerHeight;
                const translateY = scrollY * 0.3 - vh * 0.2;
                // const translateY2 = scrollY * 0.3 - 200;
                img1Ref.current.style.transform = `translateY(${translateY}px)`;
                img2Ref.current.style.transform = `translateY(${-translateY + 200}px)`;
            }
        };

        handleScroll();

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <div className="thu-nghiem">
            {/* <h1>111</h1> */}
            <img ref={img1Ref} className="cocoon cocoon1" src={images.cocoon1} style={{ width: 'auto' }} alt="" />
            <img ref={img2Ref} className="cocoon cocoon2" src={images.cocoon2} style={{ width: 'auto' }} alt="" />
        </div>
    );
};

export default ThuNghiem;
