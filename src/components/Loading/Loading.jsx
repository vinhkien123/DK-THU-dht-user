import images from '~/assets/images';

const Loading = () => {
    return (
        <div className="loading">
            <div className="overlay"></div>
            <div className="loading-ani">
                <img src={images.roundLogo} alt="" />
            </div>
        </div>
    );
};

export default Loading;
