import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const useScrollToHashElement = (offset = 220) => {
    const { hash } = useLocation();

    useEffect(() => {
        if (!hash) return;

        const el = document.querySelector(hash);
        if (el) {
            const y = el.getBoundingClientRect().top + window.scrollY - offset;
            window.scrollTo({ top: y, behavior: 'smooth' });
        }
    }, [hash, offset]);
};

export default useScrollToHashElement;
