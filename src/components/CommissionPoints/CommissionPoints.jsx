import React from 'react';

const CommissionPoints = () => {
    return (
        <div className="border-account-div">
            <h5 className="mb-3 text-decoration-underline">CHUYỂN ĐIỂM VÍ HOA HỒNG</h5>
            <div className="d-flex flex-column gap-3">
                <div className="input-item-column">
                    <label htmlFor="com1">
                        Chuyển điểm về <span style={{ color: 'red' }}>*</span>
                    </label>
                    <select id="com1" className="input-decor select-option">
                        <option value="0">Ví DHT</option>
                        <option value="1">Tài khoản ngân hàng (thu phí 1%)</option>
                    </select>
                </div>
                <div className="input-item-column">
                    <label htmlFor="com2">
                        Nhập số điểm <span style={{ color: 'red' }}>*</span>
                    </label>
                    <input type="text" id="com2" placeholder="Nhập số điểm" className="input-decor" />
                </div>
                <div className="d-flex align-items-center gap-1">
                    <input type="checkbox" name="" id="checkcom" required />
                    <label htmlFor="checkcom">
                        <b>Tôi đồng ý</b>
                    </label>
                </div>
                <div className="button-update" style={{ width: 'fit-content' }}>
                    <b>Chuyển điểm</b>
                </div>
            </div>
        </div>
    );
};

export default CommissionPoints;
