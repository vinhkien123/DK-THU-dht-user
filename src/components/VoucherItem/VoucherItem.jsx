import React from 'react';
import images from '~/assets/images';

const VoucherItem = () => {
    return (
        <div className="voucher-item-div">
            <div className='d-flex' style={{gap: '10px'}}>
              <div className="left-div">
                  <img src={images.framevoucher} alt="" />
                  <p>FREESHIP</p>
              </div>
              <div className="right-div">
                  <p className="code">NHẬP MÃ: fresship</p>
                  <p className='code-info'>Miễn phí vận chuyển cho tất cả đơn hàng</p>
                  <div className='d-flex justify-content-between'>
                      <div className='copy-code'>
                          <p>Sao chép mã</p>
                      </div>
                      <p className='req'>Điều kiện</p>
                  </div>
              </div>
            </div>
        </div>
    );
};

export default VoucherItem;
