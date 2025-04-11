import React from 'react';

const SystemPoints = () => {
    // const 
    return (
        <div className="border-account-div">
            <h5 className="mb-3 text-decoration-underline">CHUYỂN ĐIỂM HỆ THỐNG</h5>
            <div className="d-flex flex-column gap-3">
                <div className="input-item-column">
                    <label htmlFor="acc1">
                        Tài khoản nhận <span style={{ color: 'red' }}>*</span>
                    </label>
                    <input type="text" id="acc1" placeholder="Nhập tài khoản nhận" className="input-decor" />
                </div>
                <div className="input-item-column">
                    <label htmlFor="acc2">
                        Chuyển điểm đến <span style={{ color: 'red' }}>*</span>
                    </label>
                    <select id="acc2" className="input-decor select-option">
                        <option value="0">Ví tiết kiệm (thu phí 10%)</option>
                        <option value="1">Ví tiêu dùng (thu phí 10%)</option>
                    </select>
                </div>
                <div className="input-item-column">
                    <label htmlFor="acc3">
                        Nhập số điểm <span style={{ color: 'red' }}>*</span>
                    </label>
                    <input type="text" id="acc3" placeholder="Nhập số điểm" className="input-decor" />
                </div>
                <div className="d-flex align-items-center gap-1">
                    <input type="checkbox" name="" id="checksys" required />
                    <label htmlFor="checksys">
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

export default SystemPoints;
