import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import React from 'react';

const Firework = () => {
    return (
        <div className="firework-div">
            <div className="firework-overlay"></div>
            <div className="firework">
                <div className="animation">
                    <DotLottieReact src="animation1.lottie" autoplay />
                </div>
                <div className="div-alert">
                    <p>Chúc mừng bạn đã lêm level mới.</p>
                </div>
            </div>
        </div>
    );
};

export default Firework;
