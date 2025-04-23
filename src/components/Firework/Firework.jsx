import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import React from 'react';
import images from '~/assets/images';

const Firework = ({ handleClose, show, level }) => {
    return (
        <div className={`firework-div ${show ? 'show-fire' : 'hidden-fire'}`}>
            <div className="overlay"></div>
            <div className="firework-overlay">
                <div className="firework">
                    <div className="animation">
                        <DotLottieReact src="animation1.lottie" autoplay loop />
                        {/* <DotLottieReact src="loading1.lottie" autoplay loop /> */}
                    </div>
                </div>
                <div className="div-alert d-flex flex-column align-items-center gap-4">
                    <div className="alert-re">
                        {/* <img src={images.blink} className="blink" style={{ height: '60px', width: 'auto' }} alt="" /> */}
                        <p>Chúc mừng bạn đã lên level {level}</p>
                        <img src={images.crown} className="crown" style={{ height: '50px', width: 'auto' }} alt="" />
                    </div>
                    <div className="close-button" onClick={() => handleClose()}>
                        <p>Đóng</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Firework;
