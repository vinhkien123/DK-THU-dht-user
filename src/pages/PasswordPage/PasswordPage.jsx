import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import InputPassword from '~/InputPassword/InputPassword';
import { changePassword } from '~/services/AuthServices';
import { showToast } from '~/utils/showToast';

const PasswordPage = () => {
    const user = useSelector((state) => state.auth.user);
    const [password, setPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPass, setConfirmPass] = useState('');

    const handleUpdate = async () => {
        if (confirmPass === '') {
            showToast('Chưa đủ thông tin', 'error');
        } else if (confirmPass !== newPassword) {
            showToast('Mật khẩu không khớp!', 'error');
        } else {
            await changePassword(user.token, { password, newPassword });
        }
    };
    // console.log(confirmPass, newPassword);
    
    return (
        <div>
            <h5>Đổi mật khẩu</h5>
            <hr />
            <div className="d-flex flex-column gap-3">
                <div className="input-item-column">
                    <label htmlFor="pass1">
                        Mật khẩu hiện tại <span style={{ color: 'red' }}>*</span>
                    </label>
                    <InputPassword
                        id="pass1"
                        placeholder="Nhập mật khẩu hiện tại"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                </div>
                <div className="input-item-column">
                    <label htmlFor="pass2">
                        Mật khẩu mới <span style={{ color: 'red' }}>*</span>
                    </label>
                    <InputPassword
                        id="pass2"
                        placeholder="Nhập mật khẩu mới"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                    />
                </div>
                <div className="input-item-column">
                    <label htmlFor="pass3">
                        Xác nhận mật khẩu mới <span style={{ color: 'red' }}>*</span>
                    </label>
                    <InputPassword
                        id="pass3"
                        placeholder="Xác nhận mật khẩu mới"
                        value={confirmPass}
                        onChange={(e) => setConfirmPass(e.target.value)}
                    />
                </div>
                <div className="button-update" style={{ width: 'fit-content' }} onClick={handleUpdate}>
                    <b>Cập nhật</b>
                </div>
            </div>
        </div>
    );
};

export default PasswordPage;
