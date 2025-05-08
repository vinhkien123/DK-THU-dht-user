import React, { useState } from 'react';
import images from '~/assets/images';
import { IoClose } from 'react-icons/io5';
import { infoConfig } from '~/configs/infoConfig';

const RobotChat = () => {
    const [showBot, setShowBot] = useState(true);
    const [showZalo, setShowZalo] = useState(false);

    const handleClose = (e) => {
        e.stopPropagation();
        setShowBot(false);
    };

    const handleZalo = () => {
        setShowZalo((pre) => !pre);
    };

    const handleOpenZalo = () => {
        window.open(`https://zalo.me/${infoConfig.zaloPhone}`, '_blank');
    };

    return (
        <div className={`robot-chat ${showBot ? '' : 'hidden'}`}>
            <div className={`zalo-div ${showZalo ? '' : 'hidden-zalo'}`}>
                <div onClick={() => handleOpenZalo()}>
                    <img src={images.zalo} alt="" />
                </div>
            </div>
            <div className="robot-chat-2" onClick={handleZalo}>
                <div className="chat">
                    <div className="chat-2">
                        <div className="chat-text">
                            <p>Liên hệ ngay với {infoConfig.shortName} để được tư vấn sản phẩm !</p>
                        </div>
                        <div className="circle big"></div>
                        <div className="circle small"></div>
                    </div>
                </div>
                <IoClose color="#d33838" size={24} className="icon-close" onClick={handleClose} />
                <img src={images.robot} alt="" />
            </div>
        </div>
    );
};

export default RobotChat;
