import { Button, Form, Input } from 'antd';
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
import { currencyFormat } from '~/utils/currencyFormat';
import { justNumbers } from '~/utils/justNumbers';

const PayPage = () => {
    // const user = useSelector((state) => state.auth.user);
    const { data: profile } = useProfile();
    const [form] = Form.useForm();
    const location = useLocation();
    const cartFromRedux = useSelector((state) => state.cart.cartItems);
    const cartLocation = location.state !== null && [location.state];
    const cartItems = location.state !== null ? cartLocation : cartFromRedux;
    const navigate = useNavigate();
    const [walletName, setWalletName] = useState('wallet_dht');
    const [walletDht, setWalletDht] = useState(0);
    const [walletShopping, setWalletShopping] = useState(0);
    const [walletCommission, setWalletCommission] = useState(0);
    const [walletOption, setWalletOption] = useState();
    const dispatch = useDispatch();

    useEffect(() => {
        if (profile) {
            form.setFieldsValue({
                orderName: profile.full_name,
                orderPhone: profile.phone,
                orderEmail: profile.email,
            });
        }
    }, [profile, form]);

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
            if (profile?.province !== '00') {
                const pro = dataAddress.filter((item) => item.level1_id === profile.province);
                const dis = pro[0].level2s.filter((item) => item.level2_id === profile.district);
                const ward = dis[0].level3s.filter((item) => item.level3_id === profile.ward);
                form.setFieldsValue({
                    orderAddress: `${profile.address}, ${ward[0].name}, ${dis[0].name}, ${pro[0].name}`,
                });
            }
            setWalletDht(profile.wallet_dht);
            setWalletShopping(profile.wallet_shopping);
            setWalletCommission(profile.wallet_commission);
        };
        fetch();
    }, [profile, form]);

    const handlePay = async () => {
        // processing('Đang xử lý thanh toán...');
        const valid = await form.validateFields();
        const data = {
            cart: cartItems.map((item) => {
                return {
                    productId: item.id,
                    quantity: item.quantity,
                    price: item.price,
                };
            }),
            info: valid,
            walletName,
            walletOption: walletName === 'wallet_shopping' && walletOption,
        };
        const result = await createOrder(data, dispatch);
        if (result) {
            navigate('/account/orders');
        }
    };

    return (
        <div className="pay-div motion">
            <div className="div-white">
                <div>
                    <Title title="THÔNG TIN THANH TOÁN" />
                    <Form
                        form={form}
                        layout="horizontal"
                        className="form-div"
                        labelCol={{ sm: { span: 6 }, lg: { span: 6 }, md: { span: 24 } }}
                        labelWrap={{ sm: { span: 14 }, lg: { span: 14 }, md: { span: 24 } }}
                        labelAlign="left"
                    >
                        <Form.Item
                            label="Họ và tên"
                            name="orderName"
                            rules={[{ required: true, message: 'Vui lòng nhập họ và tên' }]}
                        >
                            <Input placeholder="Nhập họ và tên" />
                        </Form.Item>
                        <Form.Item
                            label="Email"
                            name="orderEmail"
                            rules={[{ required: true, message: 'Vui lòng nhập email' }]}
                        >
                            <Input placeholder="Nhập email" />
                        </Form.Item>
                        <Form.Item
                            label="Số điện thoại"
                            name="orderPhone"
                            rules={[{ required: true, message: 'Vui lòng nhập số điện thoại' }]}
                        >
                            <Input
                                placeholder="Nhập số điện thoại"
                                onChange={(e) => form.setFieldsValue({ orderPhone: justNumbers(e.target.value) })}
                            />
                        </Form.Item>
                        <Form.Item
                            label="Địa chỉ"
                            name="orderAddress"
                            rules={[{ required: true, message: 'Vui lòng nhập địa chỉ' }]}
                        >
                            <Input placeholder="Nhập địa chỉ" />
                        </Form.Item>
                    </Form>
                </div>

                <div className="div-item">
                    <Title title="THÔNG TIN BỔ SUNG" />
                    <Form form={form} layout="vertical" className="textarea">
                        <Form.Item name="orderNote" label="Ghi chú đơn hàng (tuỳ chọn)">
                            <Input.TextArea
                                rows="4"
                                cols="50"
                                placeholder="Ghi chú về đơn hàng, ví dụ: thời gian hay chỉ dẫn địa điểm giao hàng chi tiết hơn."
                            />
                        </Form.Item>
                    </Form>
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
                                        onChange={() => {
                                            setWalletName('wallet_dht');
                                            setWalletOption();
                                        }}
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
                                        onChange={() => {
                                            setWalletName('wallet_shopping');
                                            setWalletOption('wallet_dht');
                                        }}
                                    />
                                    <label htmlFor="wallet_shopping">
                                        Thanh toán bằng (50%) Ví mua hàng + (50%) Ví DHT
                                    </label>
                                </div>
                                <p>Ví mua hàng còn lại: {currencyFormat(walletShopping)}</p>
                                <p>Ví DHT còn lại: {currencyFormat(walletDht)}</p>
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
                                        onChange={() => {
                                            setWalletName('wallet_shopping');
                                            setWalletOption('wallet_commission');
                                        }}
                                    />
                                    <label htmlFor="wallet_shopping">
                                        Thanh toán bằng (50%) Ví mua hàng + (50%) Ví Hoa hồng
                                    </label>
                                </div>
                                <p>Ví mua hàng còn lại: {currencyFormat(walletShopping)}</p>
                                <p>Ví hoa hồng còn lại: {currencyFormat(walletCommission)}</p>
                            </td>
                        </tr>
                    </tbody>
                </Table>
                <div style={{ float: 'inline-end' }}>
                    <div className="d-flex flex-column ">
                        <Form.Item>
                            <Button
                                className={`button-pay ${profile?.block === 1 ? 'block' : ''}`}
                                onClick={() => profile?.block !== 1 && handlePay()}
                            >
                                <b>Tiến hành thanh toán</b>
                            </Button>
                        </Form.Item>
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
    );
};

export default PayPage;
