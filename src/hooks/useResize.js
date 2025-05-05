import { useEffect, useState } from 'react';

export const useResize = () => {
    const [widthDiv, setWidthDiv] = useState(0);

    useEffect(() => {
        const handleResize = () => {
            let width = document.documentElement.offsetWidth;
            // console.log(width);
            setWidthDiv(width);
        };

        handleResize();
        window.addEventListener('resize', handleResize);

        return () => window.removeEventListener('resize', handleResize);
    }, []);

    return { widthDiv };
};
