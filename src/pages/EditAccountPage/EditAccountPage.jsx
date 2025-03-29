import React, { useRef } from 'react';
import images from '~/assets/images';
import InputForm from '~/components/InputForm/InputForm';

const EditAccountPage = () => {
    const inputFile = useRef(null);

    const handleFile = () => {
        inputFile.current.click();
    };

    return (
        <div className="edit-account-div">
            <div className="img-div">
                <div className="img-div-2">
                    <div className="img">
                        <img src={images.avatar} alt="" />
                    </div>
                    <p>Thay ảnh</p>
                    <input ref={inputFile} type="file" id="myFile" name="filename" style={{ display: 'none' }} />
                </div>
                <div className="button-update" onClick={handleFile}>
                    <b>Update Avatar</b>
                </div>
            </div>
            <div>
                {/* <div className="input-grid-div">
                    <div className="input-item-column">
                        <label htmlFor="first-name">Họ *</label>
                        <input type="text" id="first-name" placeholder="Nhập họ" className="input-decor" />
                    </div>
                    <div className="input-item-column">
                        <label htmlFor="last-name">Tên *</label>
                        <input type="text" id="last-name" placeholder="Nhập tên" className="input-decor" />
                    </div>
                </div>
                <div className="input-item-column">
                    <label htmlFor="name-show">Tên hiển thị *</label>
                    <input type="text" id="name-show" placeholder="Nhập tên hiển thị" className="input-decor" />
                </div>
                <div className="input-item-column">
                    <label htmlFor="email">Địa chỉ email *</label>
                    <input type="email" id="email" placeholder="Nhập địa chỉ email" className="input-decor" />
                </div> */}
                <InputForm
                    className="input"
                    type={['text', 'text']}
                    label={['Họ *', 'Tên *']}
                    placeholder={['Nhập họ', 'Nhập tên']}
                />
                <InputForm
                    className="input"
                    type={['text']}
                    label={['Tên hiển thị *']}
                    placeholder={['Nhập tên hiển thị']}
                />
                <i className="italic">Tên này sẽ hiển thị trong trang Tài khoản và phần Đánh giá sản phẩm</i>
                <InputForm
                    className="input"
                    type={['email']}
                    label={['Địa chỉ email *']}
                    placeholder={['Nhập địa chỉ email']}
                />
            </div>
            <div className="mt-5">
                <h5>THAY ĐỔI MẬT KHẨU</h5>
                <hr />
                {/* <div className="input-item-column">
                    <label htmlFor="current-password">Mật khẩu hiện tại (bỏ trống nếu không đổi)</label>
                    <input
                        type="password"
                        id="current-password"
                        placeholder="Nhập mật khẩu hiện tại"
                        className="input-decor"
                    />
                </div>
                <div className="input-item-column">
                    <label htmlFor="new-password">Mật khẩu mới (bỏ trống nếu không đổi)</label>
                    <input type="password" id="new-password" placeholder="Nhập mật khẩu mới" className="input-decor" />
                </div>
                <div className="input-item-column">
                    <label htmlFor="confirm-password">Xác nhận mật khẩu mới</label>
                    <input
                        type="password"
                        id="confirm-password"
                        placeholder="Xác nhận mật khẩu mới"
                        className="input-decor"
                    />
                </div> */}

                <InputForm
                    className="input"
                    type={['password']}
                    label={['Mật khẩu hiện tại (bỏ trống nếu không đổi)']}
                    placeholder={['Nhập mật khẩu hiện tại']}
                />
                <InputForm
                    className="input"
                    type={['password']}
                    label={['Mật khẩu mới (bỏ trống nếu không đổi)']}
                    placeholder={['Nhập mật khẩu mới']}
                />
                <InputForm
                    className="input"
                    type={['password']}
                    label={['Xác nhận mật khẩu mới']}
                    placeholder={['Xác nhận mật khẩu mới']}
                />
            </div>
            <div className="button-pay mt-5" style={{ width: 'fit-content' }}>
                <p>Lưu thay đổi</p>
            </div>
        </div>
    );
};

export default EditAccountPage;
