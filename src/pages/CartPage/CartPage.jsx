import React from 'react';
import { Table } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import CounterButton from '~/components/CounterButton/CounterButton';
import { decrease, increase, removeFromCart } from '~/store/slices/CartSlices';
import { IoIosCloseCircleOutline } from 'react-icons/io';
import Title from '~/components/Title/Title';
import { Link, useNavigate } from 'react-router-dom';
import { currencyFormat } from '~/utils/currencyFormat';
import { parseImages } from '~/utils/parseImages';
import { API_CONFIG } from '~/configs/apiConfig';
import { MdDiscount } from 'react-icons/md';
import { FaArrowLeft } from 'react-icons/fa';

const CartPage = () => {
    const cartItems = useSelector((state) => state.cart.cartItems);
    const cartPay = useSelector((state) => state.cart.totalPay);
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
        <div className="cart-container common-div">
            <div className="cart-div">
                <Title title="Giỏ hàng" />
                <div className="crossbar"></div>
                {cartItems.length > 0 ? (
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
                                                        size={30}
                                                        color="gray"
                                                        onClick={() => handleRemove(item.item.id)}
                                                        style={{ cursor: 'pointer' }}
                                                    />
                                                    <Link
                                                        to={`/product/${item.item.search_text}/${item.item.id}`}
                                                        className="link-no-underline"
                                                        style={{ display: 'flex', gap: '10px', alignItems: 'center' }}
                                                    >
                                                        <img
                                                            src={`${API_CONFIG.IMAGE_URL}/${
                                                                parseImages(item.item.imgs)[0]
                                                            }`}
                                                            style={{
                                                                width: '90px',
                                                                height: '100px',
                                                                objectFit: 'cover',
                                                            }}
                                                            alt=""
                                                        />
                                                        <div>
                                                            <p>{item.item.name}</p>
                                                            <p className="show-td-table price">
                                                                {item.quantity} x{' '}
                                                                {currencyFormat(
                                                                    item.item.discount_price ?? item.item.price,
                                                                )}
                                                            </p>
                                                        </div>
                                                    </Link>
                                                </div>
                                            </td>
                                            <td className="hiden-td-table">
                                                <p className="price">
                                                    {currencyFormat(item.item.discount_price ?? item.item.price)}
                                                </p>
                                            </td>
                                            <td className="hiden-td-table">
                                                <CounterButton
                                                    count={item.quantity}
                                                    onMinus={() => handleMinus(item.item.id)}
                                                    onPlus={() => handlePlus(item.item.id)}
                                                />
                                            </td>
                                            <td>
                                                <p className="price">{currencyFormat(item.totalPrice)}</p>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </Table>
                            <div
                                className="button-pay d-flex align-items-center gap-2"
                                style={{ width: 'fit-content', marginTop: '20px' }}
                            >
                                <FaArrowLeft />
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
                                        <td className="text-end">
                                            <p className="price">{currencyFormat(cartPay)}</p>
                                        </td>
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
                                        <th colSpan={2}>
                                            <div className="d-flex align-items-center gap-1">
                                                <MdDiscount color="gray" size={22} />
                                                <p>Mã ưu đãi</p>
                                            </div>
                                        </th>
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
                ) : (
                    <div className="d-flex flex-column align-items-center p-5">
                        <p style={{ fontSize: '1.2rem' }}>Chưa có sản phẩm nào trong giỏ hàng.</p>
                        <div className="button-pay" style={{ width: 'fit-content', marginTop: '20px' }}>
                            <p>Quay lại cửa hàng</p>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default CartPage;
