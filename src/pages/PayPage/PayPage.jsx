import React, { useEffect, useMemo, useState } from 'react';
import { Table } from 'react-bootstrap';
import { IoWarningOutline } from 'react-icons/io5';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import Title from '~/components/Title/Title';
import { API_CONFIG } from '~/configs/apiConfig';
import { dataAddress } from '~/data';
import { useProfile } from '~/hooks/useProfile';
import { createOrder } from '~/services/UserServices';
import { removeAllCart } from '~/store/slices/CartSlices';
import { currencyFormat } from '~/utils/currencyFormat';
import { justNumbers } from '~/utils/justNumbers';
import { processing } from '~/utils/processing';
import { showToast } from '~/utils/showToast';
import { successToast } from '~/utils/successToast';

const PayPage = () => {
    // const user = useSelector((state) => state.auth.user);
    const { data: profile } = useProfile();
    const location = useLocation();
    const cartFromRedux = useSelector((state) => state.cart.cartItems);
    const cartLocation = location.state !== null && [location.state];
    const cartItems = location.state !== null ? cartLocation : cartFromRedux;
    const navigate = useNavigate();
    const [walletName, setWalletName] = useState('wallet_dht');
    const [info, setInfo] = useState({
        orderName: '',
        orderPhone: '',
        orderEmail: '',
        orderAddress: '',
        orderNote: '',
    });
    const [walletDht, setWalletDht] = useState(0);
    const [walletShopping, setWalletShopping] = useState(0);
    const dispatch = useDispatch();

    useEffect(() => {
        if (profile) {
            setInfo({
                orderName: profile.full_name,
                orderPhone: profile.phone,
                orderEmail: profile.email,
            });
        }
    }, [profile]);

    const totalPay = useMemo(() => {
        return cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
    }, [cartItems]);

    useEffect(() => {
        if (!cartItems || cartItems.length === 0) {
            navigate('/cart');
        }
    }, [cartItems, navigate]);

    useEffect(() => {
        const fetch = async () => {
            // const data = await profile();
            if (profile?.province !== '00') {
                const pro = dataAddress.filter((item) => item.level1_id === profile.province);
                const dis = pro[0].level2s.filter((item) => item.level2_id === profile.district);
                const ward = dis[0].level3s.filter((item) => item.level3_id === profile.ward);
                setInfo((pre) => ({
                    ...pre,
                    orderAddress: `${profile.address}, ${ward[0].name}, ${dis[0].name}, ${pro[0].name}`,
                }));
            }
            setWalletDht(profile.wallet_dht);
            setWalletShopping(profile.wallet_shopping);
        };
        fetch();
    }, [profile]);

    const handleInfo = (e) => {
        const { name, value } = e.target;
        setInfo((pre) => ({
            ...pre,
            [name]: name === 'orderPhone' ? justNumbers(value) : value,
        }));
    };
    // console.log(info);

    const handlePay = async () => {
        if (info.orderAddress === '' || info.orderEmail === '' || info.orderName === '' || info.orderPhone === '') {
            showToast('Vui lòng nhập thông tin giao hàng', 'error');
        } else {
            processing('Đang xử lý thanh toán...');
            const data = {
                cart: cartItems.map((item) => {
                    return {
                        productId: item.id,
                        quantity: item.quantity,
                        price: item.price,
                    };
                }),
                info,
                walletName,
            };
            const result = await createOrder(data);
            if (result) {
                successToast('Đặt hàng thành công!');
                dispatch(removeAllCart());
                navigate('/account/orders');
            } else {
                Swal.close();
            }
        }
    };

    return (
        <div>
            <div className="pay-div">
                <div>
                    <div>
                        <Title title="THÔNG TIN THANH TOÁN" />
                        <div className="row-input">
                            <label htmlFor="orderName">
                                Họ và tên <span style={{ color: 'red' }}>*</span>
                            </label>
                            <input
                                type="text"
                                className="input-decor"
                                name="orderName"
                                id="orderName"
                                placeholder="Họ và tên"
                                value={info.orderName}
                                onChange={handleInfo}
                            />
                        </div>
                        <div className="row-input">
                            <label htmlFor="orderEmail">
                                E-mail <span style={{ color: 'red' }}>*</span>
                            </label>
                            <input
                                type="email"
                                className="input-decor"
                                name="orderEmail"
                                id="orderEmail"
                                placeholder="E-mail"
                                value={info.orderEmail}
                                onChange={handleInfo}
                            />
                        </div>
                        <div className="row-input">
                            <label htmlFor="orderPhone">
                                Số điện thoại <span style={{ color: 'red' }}>*</span>
                            </label>
                            <input
                                type="text"
                                className="input-decor"
                                name="orderPhone"
                                id="orderPhone"
                                placeholder="Số điện thoại"
                                value={info.orderPhone}
                                onChange={handleInfo}
                            />
                        </div>
                        <div className="row-input">
                            <label htmlFor="orderAddress">
                                Địa chỉ <span style={{ color: 'red' }}>*</span>
                            </label>
                            <input
                                type="text"
                                className="input-decor"
                                name="orderAddress"
                                id="orderAddress"
                                placeholder="Địa chỉ"
                                value={info.orderAddress}
                                onChange={handleInfo}
                            />
                        </div>
                    </div>

                    <div>
                        <Title title="THÔNG TIN BỔ SUNG" />
                        <div className="textarea">
                            <label htmlFor="orderNote">Ghi chú đơn hàng (tuỳ chọn)</label>
                            <textarea
                                className="input-decor"
                                id="orderNote"
                                name="orderNote"
                                rows="4"
                                cols="50"
                                value={info.orderNote}
                                placeholder="Ghi chú về đơn hàng, ví dụ: thời gian hay chỉ dẫn địa điểm giao hàng chi tiết hơn."
                                onChange={handleInfo}
                            />
                        </div>
                    </div>
                </div>
                <div className="pay-div-2">
                    <Title title="ĐƠN HÀNG CỦA BẠN" />
                    <Table>
                        <thead>
                            <tr>
                                <th>SẢN PHẨM</th>
                                <th className="text-end">TẠM TÍNH</th>
                            </tr>
                        </thead>
                        <tbody>
                            {cartItems.map((item) => (
                                <tr key={item.id}>
                                    <td style={{ display: 'flex', gap: '10px' }}>
                                        {/* <div > */}
                                        <img
                                            src={`${API_CONFIG.IMAGE_URL}/${item.img}`}
                                            style={{
                                                width: '70px',
                                                height: '80px',
                                                objectFit: 'cover',
                                            }}
                                            alt=""
                                        />
                                        <p>
                                            {item.name} <b>x {item.quantity}</b>
                                        </p>
                                        {/* </div> */}
                                    </td>
                                    <td className="price text-end">{currencyFormat(item.price)}</td>
                                </tr>
                            ))}
                            {/* <tr>
                                <th>Tạm tính</th>
                            </tr> */}
                            <tr>
                                <th>Tổng</th>
                                <td className="price text-end" style={{ fontSize: '1.2rem' }}>
                                    {currencyFormat(totalPay)}
                                </td>
                            </tr>
                            <tr>
                                <td colSpan={2} className="td-pay">
                                    <div className="radio-pay">
                                        <input
                                            type="radio"
                                            id="wallet_dht"
                                            name="walletName"
                                            value={walletName}
                                            checked={walletName === 'wallet_dht'}
                                            onChange={() => setWalletName('wallet_dht')}
                                        />
                                        <label htmlFor="wallet_dht">Thanh toán bằng Ví DHT</label>
                                    </div>
                                    <p>Ví còn lại: {currencyFormat(walletDht)}</p>
                                </td>
                            </tr>
                            <tr>
                                <td colSpan={2} className="td-pay">
                                    <div className="radio-pay">
                                        <input
                                            type="radio"
                                            id="wallet_shopping"
                                            name="walletName"
                                            value={walletName}
                                            onChange={() => setWalletName('wallet_shopping')}
                                        />
                                        <label htmlFor="wallet_shopping">Thanh toán bằng Ví mua hàng</label>
                                    </div>
                                    <p>Ví còn lại: {currencyFormat(walletShopping)}</p>
                                </td>
                            </tr>
                        </tbody>
                    </Table>
                    <div style={{float: 'inline-end'}}>
                        <div className='d-flex flex-column '>
                            <div
                                className={`button-pay ${profile?.block === 1 ? 'block' : ''}`}
                                onClick={() => profile?.block !== 1 && handlePay()}
                            >
                                <b>Tiến hành thanh toán</b>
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
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PayPage;
