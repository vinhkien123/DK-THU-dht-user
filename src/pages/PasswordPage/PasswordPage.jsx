import React from 'react';
import InputPassword from '~/InputPassword/InputPassword';

const PasswordPage = () => {
    return (
        <div>
            <h5>Đổi mật khẩu</h5>
            <hr />
            <div className="d-flex flex-column gap-3">
                <div className="input-item-column">
                    <label htmlFor="pass1">Mật khẩu hiện tại *</label>
                    <InputPassword id="pass1" placeholder="Nhập mật khẩu hiện tại" />
                </div>
                <div className="input-item-column">
                    <label htmlFor="pass2">Mật khẩu mới *</label>
                    <InputPassword id="pass2" placeholder="Nhập mật khẩu mới" />
                </div>
                <div className="input-item-column">
                    <label htmlFor="pass3">Xác nhận mật khẩu mới *</label>
                    <InputPassword id="pass3" placeholder="Xác nhận mật khẩu mới" />
                </div>
                <div className="button-update" style={{ width: 'fit-content' }}>
                    <b>Cập nhật</b>
                </div>
            </div>
        </div>
    );
};

export default PasswordPage;
