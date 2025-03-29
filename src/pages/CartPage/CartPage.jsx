import React from 'react';
import { Table } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import CounterButton from '~/components/CounterButton/CounterButton';
import { decrease, increase, removeFromCart } from '~/store/slices/CartSlices';
import { IoIosCloseCircleOutline } from 'react-icons/io';
import Title from '~/components/Title/Title';
import { useNavigate } from 'react-router-dom';
import Signboard from '~/components/Signboard/Signboard';
import { currencyFormat } from '~/utils/currencyFormat';
import { updatePrice } from '~/utils/updatePrice';

const CartPage = () => {
    const cartItems = useSelector((state) => state.cart.cartItems);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleMinus = (id) => {
        dispatch(decrease(id));
    };

    const handlePlus = (id) => {
        dispatch(increase(id));
    };

    const handleRemove = (id) => {
        dispatch(removeFromCart(id));
    };

    const handlePay = () => {
        navigate('/thanh-toan');
    };

    return (
        <div className="cart-container">
            <div className="cart-div">
                <Title title="Giỏ hàng" />
                <div className="crossbar"></div>
                <div className="info-cart-div">
                    <div>
                        <Table style={{ height: 'fit-content' }}>
                            <thead>
                                <tr>
                                    <th>SẢN PHẨM</th>
                                    <th className="hiden-td-table">GIÁ</th>
                                    <th className="hiden-td-table">SỐ LƯỢNG</th>
                                    <th>TẠM TÍNH</th>
                                </tr>
                            </thead>
                            <tbody>
                                {cartItems.map((item) => (
                                    <tr key={item.id} className="align-middle">
                                        <td style={{ maxWidth: '300px' }}>
                                            <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                                                <IoIosCloseCircleOutline
                                                    size={50}
                                                    color="gray"
                                                    onClick={() => handleRemove(item.item.id)}
                                                />
                                                <img
                                                    src={item.item.img[0]}
                                                    style={{ width: '90px', height: '100px', objectFit: 'cover' }}
                                                    alt=""
                                                />
                                                <div>
                                                    <p>{item.item.name}</p>
                                                    <p className="show-td-table">
                                                        {item.quantity} x{' '}
                                                        {updatePrice(item.item.price, item.item.discount)}
                                                    </p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="hiden-td-table">
                                            {currencyFormat(updatePrice(item.item.price, item.item.discount))}
                                        </td>
                                        <td className="hiden-td-table">
                                            <CounterButton
                                                count={item.quantity}
                                                onMinus={() => handleMinus(item.item.id)}
                                                onPlus={() => handlePlus(item.item.id)}
                                            />
                                        </td>
                                        <td>{currencyFormat(item.totalPrice)}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </Table>
                        <div className="button-pay" style={{ width: 'fit-content', marginTop: '20px' }}>
                            <p>Tiếp tục xem sản phẩm</p>
                        </div>
                    </div>
                    <div className="vertical"></div>
                    <div>
                        <Table>
                            <thead>
                                <tr>
                                    <th colSpan={2}>TỔNG CỘNG GIỎ HÀNG</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>Tạm tính</td>
                                    <td className="text-end">11</td>
                                </tr>
                                <tr>
                                    <td>Tổng</td>
                                    <td className="text-end">11</td>
                                </tr>
                            </tbody>
                        </Table>
                        <div className="button-pay" onClick={handlePay} style={{ marginTop: '20px' }}>
                            <b>Tiến hành thanh toán</b>
                        </div>
                        <Table className="mt-4">
                            <thead>
                                <tr>
                                    <th colSpan={2}>Mã ưu đãi</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <div style={{ border: '1px solid rgb(212, 212, 212)', marginTop: '10px' }}>
                                        <input type="text" placeholder="Mã ưu đãi" />
                                    </div>
                                </tr>
                            </tbody>
                        </Table>
                        <div className="button-pay" style={{ marginTop: '20px' }}>
                            <b>Áp dụng</b>
                        </div>
                    </div>
                </div>
            </div>
            <Signboard />
        </div>
    );
};

export default CartPage;
