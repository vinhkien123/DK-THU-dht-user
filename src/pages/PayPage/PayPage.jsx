import React, { useState } from 'react';
import { Table } from 'react-bootstrap';
import Signboard from '~/components/Signboard/Signboard';
import Title from '~/components/Title/Title';

const PayPage = () => {
    const [payMethod, setPayMethod] = useState('transfer');

    return (
        <div>
            <div className="pay-div">
                <div>
                    <div>
                        <Title title="THÔNG TIN THANH TOÁN" />
                        <div className="row-input">
                            <label htmlFor="">Họ và tên</label>
                            <input type="text" className="input-decor" name="" id="" placeholder="Họ và tên" />
                        </div>
                        <div className="row-input">
                            <label htmlFor="">E-mail (tuỳ chọn)</label>
                            <input type="text" className="input-decor" name="" id="" placeholder="E-mail" />
                        </div>
                        <div className="row-input">
                            <label htmlFor="">Số điện thoại</label>
                            <input type="text" className="input-decor" name="" id="" placeholder="Số điện thoại" />
                        </div>
                        <div className="row-input">
                            <label htmlFor="">Địa chỉ</label>
                            <input type="text" className="input-decor" name="" id="" placeholder='Địa chỉ' />
                        </div>
                    </div>

                    <div>
                        <Title title="THÔNG TIN BỔ SUNG" />
                        <div className="textarea">
                            <label>Ghi chú đơn hàng (tuỳ chọn)</label>
                            <textarea
                                className="input-decor"
                                id=""
                                name=""
                                rows="4"
                                cols="50"
                                placeholder="Ghi chú về đơn hàng, ví dụ: thời gian hay chỉ dẫn địa điểm giao hàng chi tiết hơn."
                            />
                        </div>
                    </div>
                </div>
                <div>
                    <Title title="ĐƠN HÀNG CỦA BẠN" />
                    <Table>
                        <thead>
                            <tr>
                                <th>SẢN PHẨM</th>
                                <th className="text-end">TẠM TÍNH</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <th>Tạm tính</th>
                                <td></td>
                            </tr>
                            <tr>
                                <th>Tổng</th>
                                <td></td>
                            </tr>
                            <tr>
                                <td colSpan={2} className="td-pay">
                                    <div className="radio-pay">
                                        <input
                                            type="radio"
                                            id="transfer"
                                            name="payMethod"
                                            value={payMethod}
                                            checked={payMethod === 'transfer'}
                                            onChange={() => setPayMethod('transfer')}
                                        />
                                        <label htmlFor="transfer">Chuyển khoản ngân hàng</label>
                                    </div>
                                    <p className={`${payMethod === 'transfer' ? 'show' : ''}`}>
                                        Thực hiện thanh toán vào ngay tài khoản ngân hàng của chúng tôi. Vui lòng sử
                                        dụng Mã đơn hàng của bạn trong phần Nội dung thanh toán. Đơn hàng sẽ đươc giao
                                        sau khi tiền đã chuyển.
                                    </p>
                                </td>
                            </tr>
                            <tr>
                                <td colSpan={2} className="td-pay">
                                    <div className="radio-pay">
                                        <input
                                            type="radio"
                                            id="cash"
                                            name="payMethod"
                                            value={payMethod}
                                            onChange={() => setPayMethod('cash')}
                                        />
                                        <label htmlFor="cash">Thanh toán khi nhận hàng</label>
                                    </div>
                                    <p className={`${payMethod === 'cash' ? 'show' : ''}`}>
                                        Trả tiền mặt khi giao hàng
                                    </p>
                                </td>
                            </tr>
                        </tbody>
                    </Table>
                </div>
            </div>
            <Signboard />
        </div>
    );
};

export default PayPage;
