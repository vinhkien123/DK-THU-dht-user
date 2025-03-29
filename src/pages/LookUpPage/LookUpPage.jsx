import React from 'react';
import InputForm from '~/components/InputForm/InputForm';

const LookUpPage = () => {
    return (
        <div className="lookup-div">
            <h5>Tra cứu đơn hàng</h5>
            <div className="crossbar mt-3"></div>
            <p className='text'>
                Để theo dõi đơn hàng của bạn xin vui lòng nhập ID đơn hàng của bạn vào ô dưới đây và nhấn nút "Theo
                dõi". ID đơn hàng đã được gửi cho bạn qua biên lai và qua email xác nhận mà bạn nhận được.
            </p>
            <InputForm
                className="input"
                type={['text', 'text']}
                label={['ID đơn hàng', 'Email thanh toán']}
                placeholder={[
                    'Tìm thấy trong email xác nhận đơn hàng của bạn',
                    'Email được sử dụng trong quá trình thanh toán',
                ]}
            />
            <div className="button-pay mt-5" style={{ width: 'fit-content' }}>
                <p>Theo dõi</p>
            </div>
        </div>
    );
};

export default LookUpPage;
