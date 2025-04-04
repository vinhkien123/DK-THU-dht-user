import React from 'react';

const NotFoundPage = () => {
    return (
        <div className="found-div">
            <p className='title'>404</p>
            <div>
                <h1>Oops! That page can’t be found.</h1>
                <p className='mt-2'>It looks like nothing was found at this location. Maybe try one of the links below or a search?</p>
            </div>
        </div>
    );
};

export default NotFoundPage;
