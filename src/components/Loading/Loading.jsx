import images from '~/assets/images';

const Loading = () => {
    return (
        <div className="loading">
            <div className="overlay"></div>
            <div className="loading-ani">
                <div className="group">
                    <img src={images.roundLogo} alt="" />
                    {/* <div className='div-loader'>
                        <div className="loader"></div>
                    </div> */}
                </div>
            </div>
        </div>
    );
};

export default Loading;
