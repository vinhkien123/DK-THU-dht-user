import React from 'react';
import InputForm from '~/components/InputForm/InputForm';

const AddressPage = () => {
    return (
        <div className="address-div">
            <h5>Địa chỉ</h5>
            <div className="crossbar mt-3"></div>
            <InputForm
                className="input"
                type={['text', 'email']}
                label={['Họ và tên', 'Email']}
                placeholder={['Nhập họ và tên', 'Nhập email']}
            />
            <InputForm
                className="input"
                type={['text', 'text']}
                label={['Số điện thoại', 'Địa chỉ']}
                placeholder={['Nhập số điện thoại', 'Nhập địa chỉ']}
            />
            <InputForm className="input" type={['text']} label={['Thành phố']} placeholder={['Nhập thành phố']} />
            <div className="button-pay mt-5" style={{ width: 'fit-content' }}>
                <p>Lưu địa chỉ</p>
            </div>
        </div>
    );
};

export default AddressPage;
