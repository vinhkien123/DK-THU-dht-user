import { useRef, useState } from 'react';
import { showToast } from '~/utils/showToast';

export const useCopy = () => {
    const [copy, setCopy] = useState(false);
    const timeout = useRef();

    const handleCopy = async (textCopy) => {
        try {
            await navigator.clipboard.writeText(textCopy);
            setCopy(true);

            if (timeout.current) {
                clearTimeout(timeout.current);
            }

            timeout.current = setTimeout(() => {
                setCopy(false);
            }, 2000);
        } catch (error) {
            showToast('Không thể sao chép!', 'error');
            console.log(error);
        }
    };

    return { copy, handleCopy };
};
