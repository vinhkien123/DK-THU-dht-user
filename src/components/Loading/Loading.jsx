import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import React from 'react';

const Loading = () => {
    return (
        <div className="loading">
            <div className="overlay"></div>
            <div className="loading-ani">
                <h1>Đang tải dữ liệu...</h1>
                <div className="animation">
                    <DotLottieReact src="loading1.lottie" autoplay loop />
                </div>
            </div>
        </div>
    );
};

export default Loading;
