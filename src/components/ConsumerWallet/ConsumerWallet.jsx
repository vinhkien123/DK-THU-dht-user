import React from 'react';

const ConsumerWallet = () => {
    return (
        <div className="border-account-div">
            <h5 className="mb-3 text-decoration-underline">CHUYỂN ĐIỂM VÍ TIÊU DÙNG</h5>
            <div className="d-flex flex-column gap-3">
                <div className="input-item-column">
                    <label htmlFor="con1">
                        Nhập số điểm <span style={{ color: 'red' }}>*</span>
                    </label>
                    <input type="text" id="con1" placeholder="Nhập số điểm" className="input-decor" />
                </div>
                <div className="input-item-column">
                    <label htmlFor="con2">
                        Chuyển điểm về <span style={{ color: 'red' }}>*</span>
                    </label>
                    <select id="con2" className="input-decor select-option">
                        <option value="0">Ví DHT</option>
                        <option value="1">Ví hoa hồng</option>
                    </select>
                </div>
                <div className="d-flex align-items-center gap-1">
                    <input type="checkbox" name="" id="checkcon" required />
                    <label htmlFor="checkcon">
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

export default ConsumerWallet;
