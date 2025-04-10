import React from 'react';

const UnCommissionPoints = () => {
    return (
        <div className="border-account-div">
            <h5 className="mb-3 text-decoration-underline">CHUYỂN ĐIỂM VÍ HOA HỒNG CHƯA NHẬN</h5>
            <form className="d-flex flex-column gap-3">
                <div className="input-item-column">
                    <label htmlFor="uncom1">
                        Nhập số điểm <span style={{ color: 'red' }}>*</span>
                    </label>
                    <input type="text" id="uncom1" placeholder="Nhập số điểm (1dht = 1đ)" className="input-decor" />
                </div>
                <div className="d-flex align-items-center gap-1">
                    <input type="checkbox" name="" id="checkun" required />
                    <label htmlFor="checkun">
                        <b>Tôi đồng ý</b>
                    </label>
                </div>
                <button type="submit" className="button-update" style={{ width: 'fit-content' }}>
                    <b>Chuyển điểm</b>
                </button>
            </form>
        </div>
    );
};

export default UnCommissionPoints;
