import React from 'react';

const BankAccountForm = () => {
    return (
        <div className="border-account-div">
            <h5 className="mb-3 text-decoration-underline">CẬP NHẬT TÀI KHOẢN NGÂN HÀNG</h5>
            <div className="d-flex flex-column gap-3">
                <div className="input-item-column">
                    <label htmlFor="item1">
                        Số tài khoản <span style={{ color: 'red' }}>*</span>
                    </label>
                    <input type="text" id="item1" placeholder="Nhập số tài khoản" className="input-decor" />
                </div>
                <div className="input-item-column">
                    <label htmlFor="item2">
                        Chủ tài khoản <span style={{ color: 'red' }}>*</span>
                    </label>
                    <input type="text" id="item2" placeholder="Nhập chủ tài khoản" className="input-decor" />
                </div>
                <div className="input-item-column">
                    <label htmlFor="item3">
                        Ngân hàng <span style={{ color: 'red' }}>*</span>
                    </label>
                    <input type="text" id="item3" placeholder="Nhập tên ngân hàng" className="input-decor" />
                </div>
                <div className="input-item-column">
                    <label htmlFor="item4">
                        Chi nhánh ngân hàng <span style={{ color: 'red' }}>*</span>
                    </label>
                    <input type="text" id="item4" placeholder="Nhập chi nhánh ngân hàng" className="input-decor" />
                </div>

                <div className="button-update" style={{ width: 'fit-content' }}>
                    <b>Cập nhật</b>
                </div>
            </div>
        </div>
    );
};

export default BankAccountForm;
