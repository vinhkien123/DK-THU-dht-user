import React, { useEffect, useMemo } from 'react';
import { Table } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import CounterButton from '~/components/CounterButton/CounterButton';
import { decrease, increase, inputCart, removeFromCart, updatePrice } from '~/store/slices/CartSlices';
import { IoIosCloseCircleOutline } from 'react-icons/io';
import Title from '~/components/Title/Title';
import { Link, useNavigate } from 'react-router-dom';
import { currencyFormat } from '~/utils/currencyFormat';
import { API_CONFIG } from '~/configs/apiConfig';
import { MdDiscount } from 'react-icons/md';
import { FaArrowLeft } from 'react-icons/fa';
import { checkCart } from '~/services/UserServices';
import { alert } from '~/utils/alert';
import { useProfile } from '~/hooks/useProfile';
import { IoWarningOutline } from 'react-icons/io5';

const CartPage = () => {
    // const user = useSelector((state) => state.auth.user);
    const token = useSelector((state) => state.auth.token);
    const cartItems = useSelector((state) => state.cart.cartItems);
    const cartPay = useSelector((state) => state.cart.totalPay);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { data: profile } = useProfile();

    const cart = useMemo(() => {
        return {
            cart: cartItems.map((item) => ({
                productId: item.id,
                quantity: item.quantity,
                price: item.price,
            })),
        };
    }, [cartItems]);

    useEffect(() => {
        const fetch = async () => {
            if (token && token !== null) {
                const data = await checkCart(cart);
                data.map((item) => {
                    switch (item.status) {
                        case 'price_changed':
                            dispatch(updatePrice(item));
                            break;
                        case 'not_found':
                            item.flag = true;
                            // dispatch(updatePrice(item));
                            break;
                        default:
                            break;
                    }
                });
            }
        };
        fetch();
    }, [cart, dispatch, token]);
    // console.log(cartItems);

    const handleMinus = (id) => {
        dispatch(decrease(id));
    };

    const handlePlus = (id) => {
        dispatch(increase(id));
    };

    const handleRemove = (id) => {
        dispatch(removeFromCart(id));
    };

    const handlePay = async () => {
        const data = await checkCart(cart);
        for (const item of data) {
            if (item.status !== 'ok') {
                const result = await alert(
                    'Đã có sản phẩm bị thay đổi trong giỏ hàng, hệ thống sẽ load lại thông tin để tiếp tục!',
                );
                if (result.isConfirmed) {
                    dispatch(updatePrice(item));
                }
                return;
            }
        }

        navigate('/checkout');
    };
    const handleCount = (value, id) => {
        dispatch(inputCart({ id, count: value }));
    };

    return (
        <div className="cart-container common-div motion">
            <div className="cart-div">
                <Title title="Giỏ hàng" />
                <div className="crossbar"></div>
                {cartItems.length > 0 ? (
                    <div className="info-cart-div">
                        <div>
                            <Table style={{ height: 'fit-content' }}>
                                <thead>
                                    <tr>
                                        {/* <th></th> */}
                                        <th colSpan={2}>SẢN PHẨM</th>
                                        <th className="hiden-td-table">GIÁ</th>
                                        <th className="hiden-td-table">SỐ LƯỢNG</th>
                                        <th>TẠM TÍNH</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {cartItems.map((item) => (
                                        <tr key={item.id} className={`align-middle ${item.flag ? 'flag' : ''}`}>
                                            <td>
                                                <IoIosCloseCircleOutline
                                                    size={30}
                                                    color="gray"
                                                    onClick={() => handleRemove(item.id)}
                                                    style={{ cursor: 'pointer' }}
                                                />
                                            </td>
                                            <td style={{ maxWidth: '300px' }}>
                                                <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                                                    <Link
                                                        to={`/product/${item.search_text}/${item.id}`}
                                                        className="link-no-underline"
                                                        style={{ display: 'flex', gap: '10px', alignItems: 'center' }}
                                                    >
                                                        <img
                                                            src={`${API_CONFIG.IMAGE_URL}/${item.img}`}
                                                            style={{
                                                                width: '90px',
                                                                height: '100px',
                                                                objectFit: 'cover',
                                                            }}
                                                            alt=""
                                                        />
                                                        <div>
                                                            <p>{item.name}</p>
                                                            <p className="show-td-table price">
                                                                {item.quantity} x {currencyFormat(item.price)}
                                                            </p>
                                                        </div>
                                                    </Link>
                                                </div>
                                            </td>
                                            <td className="hiden-td-table">
                                                {!item.flag && <p className="price">{currencyFormat(item.price)}</p>}
                                            </td>
                                            <td className="hiden-td-table">
                                                {!item.flag && (
                                                    <CounterButton
                                                        count={item.quantity}
                                                        onMinus={() => handleMinus(item.id)}
                                                        onPlus={() => handlePlus(item.id)}
                                                        onCount={(value) => handleCount(value, item.id)}
                                                    />
                                                )}
                                            </td>
                                            <td>
                                                {!item.flag && (
                                                    <p className="price">
                                                        {currencyFormat(item.price * item.quantity)}
                                                    </p>
                                                )}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </Table>
                            <Link
                                to={'/'}
                                className="button-pay d-flex align-items-center gap-2 text-decoration-none"
                                style={{ width: 'fit-content', marginTop: '20px' }}
                            >
                                <FaArrowLeft />
                                <p>Tiếp tục xem sản phẩm</p>
                            </Link>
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
                                </tbody>
                            </Table>
                            <div
                                className={`button-pay ${profile?.block === 1 ? 'block' : ''}`}
                                onClick={() => profile?.block !== 1 && handlePay()}
                                style={{ marginTop: '20px' }}
                            >
                                <h5>
                                    <b>Tiến hành thanh toán</b>
                                </h5>
                            </div>
                            {profile?.block === 1 && (
                                <div
                                    className="d-flex gap-2 align-items-center mt-2"
                                    style={{ color: 'var(--button-color)' }}
                                >
                                    <IoWarningOutline size={20} className="icon" />
                                    <p>Tài khoản của bạn đã bị khóa</p>
                                </div>
                            )}
                            <div className="mt-4">
                                <div className="d-flex align-items-center gap-1">
                                    <MdDiscount color="gray" size={22} />
                                    <p>Mã ưu đãi</p>
                                </div>
                                <hr />
                                <div>
                                    <input className="input-decor" type="text" placeholder="Mã ưu đãi" />
                                </div>
                            </div>
                            <div className="button-pay" style={{ marginTop: '20px' }}>
                                <h5>
                                    <b>Áp dụng</b>
                                </h5>
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="d-flex flex-column align-items-center p-5">
                        <p>Chưa có sản phẩm nào trong giỏ hàng.</p>
                        <Link
                            to={'/'}
                            className="button-pay"
                            style={{ width: 'fit-content', marginTop: '20px', textDecoration: 'none' }}
                        >
                            <p>Quay lại cửa hàng</p>
                        </Link>
                    </div>
                )}
            </div>
        </div>
    );
};

export default CartPage;
