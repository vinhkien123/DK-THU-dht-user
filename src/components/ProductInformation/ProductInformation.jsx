import React from 'react';

const ProductInformation = ({ infomation }) => {
    return (
        <div className="product-info-div common-div">
            <h5>
                <b>Thông tin sản phẩm</b>
            </h5>
            {infomation ? (
                <div className="info mt-3">
                    <div dangerouslySetInnerHTML={{ __html: infomation }}></div>
                </div>
            ) : (
                <p className="mt-3">Thông tin đang được cập nhật</p>
            )}
        </div>
    );
};

export default ProductInformation;
