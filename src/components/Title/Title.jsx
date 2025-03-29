import React from 'react';

const Title = ({title}) => {
    return (
        <div>
            <h4
                style={{
                    borderBottom: '2px solid #d33838',
                    paddingBottom: '10px',
                    width: 'fit-content',
                    // marginLeft: '20px',
                }}
            >
                {title}
            </h4>
        </div>
    );
};

export default Title;
