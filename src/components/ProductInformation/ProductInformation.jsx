import React, { useEffect, useRef, useState } from 'react';

const ProductInformation = ({ infomation }) => {
    const [show, setShow] = useState(false);
    const [textHeight, setTextHeight] = useState(0);
    const divRef = useRef(null);

    useEffect(() => {
        if (divRef.current) {
            setTextHeight(divRef.current.offsetHeight);
        }
    }, []);

    return (
        <div className="product-info-div common-div">
            <h5>Thông tin sản phẩm</h5>
            <div className="info">
                <div
                    ref={divRef}
                    className={`text ${show ? 'show' : ''}`}
                    dangerouslySetInnerHTML={{ __html: infomation }}
                ></div>
                {/* {!show && ( */}
                {textHeight > 100 && (
                    <div className="button-more" onClick={() => setShow((pre) => !pre)}>
                        <p>{show ? 'Thu gọn' : 'Xem toàn bộ nội dung'}</p>
                    </div>
                )}
                {/* )} */}
            </div>
        </div>
    );
};

export default ProductInformation;
