import dayjs from 'dayjs';
import moment from 'moment';
import React, { useState } from 'react';
import { FaAngleDown } from 'react-icons/fa';
import { API_CONFIG } from '~/configs/apiConfig';
import { statusOrder } from '~/constants';
import { currencyFormat } from '~/utils/currencyFormat';
import { parseImages } from '~/utils/parseImages';

const ItemOrder = ({ props }) => {
    console.log('aa', new Date('2025-04-11T01:07:44.000Z').toLocaleString('vi-VN'));
    const [show, setShow] = useState(false);

    return (
        <div className="item-order-div">
            <div className="d-flex justify-content-between">
                <div>
                    <p>
                        <span className="hidden-p">ID đơn hàng:</span> <b>{props.orderId} </b>
                    </p>
                    <p>(Thời gian đặt hàng: {moment(props.created_at).format('HH:mm DD/MM/YYYY')})</p>
                </div>
                <div>
                    <p>
                        <span className="hidden-p">Trạng thái:</span>
                        <span style={{ color: 'var(--primary)' }}>
                            {' '}
                            {statusOrder[props.status]}{' '}
                            {/* {props.reviewedAt !== null && `(${(props.reviewedAt).format('HH:mm DD/MM/YYYY')})`} */}
                        </span>
                    </p>
                </div>
            </div>
            <hr className="my-2" />
            <div>
                {JSON.parse(props.cartSnapshot).map((item) => (
                    <div key={item.productId}>
                        <div className="d-flex justify-content-between align-items-center">
                            <div className="d-flex gap-3">
                                <img
                                    src={`${API_CONFIG.IMAGE_URL}/${parseImages(item.productDetail.imgs)[0]}`}
                                    style={{ height: '100px', width: '80px', objectFit: 'cover' }}
                                    alt=""
                                />
                                <div>
                                    <p>{item.productDetail.name.toUpperCase()}</p>
                                    <b>x{item.quantity}</b>
                                </div>
                            </div>
                            <div>
                                <p className="text-decoration-line-through">
                                    {item.productDetail.discount_price !== null &&
                                        currencyFormat(item.productDetail.price)}
                                </p>
                                <p className="price">
                                    {currencyFormat(item.productDetail.discount_price ?? item.productDetail.price)}
                                </p>
                            </div>
                        </div>
                        <hr />
                    </div>
                ))}
            </div>
            <div>
                <div className="d-flex justify-content-between">
                    <div
                        className="d-flex align-items-center gap-1"
                        onClick={() => setShow((pre) => !pre)}
                        style={{ cursor: 'pointer' }}
                    >
                        <p>Xem chi tiết</p>
                        <FaAngleDown className={`icon-detail ${show ? 'down' : ''}`} />
                    </div>
                    <div className="d-flex align-items-end flex-column">
                        <p>
                            Phương thức thanh toán:{' '}
                            {props.walletName === 'wallet_dht' ? 'Thanh toán qua ví DHT' : 'Thanh toán qua ví mua hàng'}
                        </p>
                        <b>
                            Tổng:{' '}
                            <span className="price" style={{ fontSize: '1.2rem' }}>
                                {currencyFormat(props.totalAmount)}
                            </span>
                        </b>
                    </div>
                </div>
                <div className={`more-oder ${show ? 'show' : ''}`}>
                    <p>
                        Họ tên người nhận: <b>{props.orderName}</b>
                    </p>
                    <p>
                        Số điện thoại: <b>{props.orderPhone}</b>
                    </p>
                    <p>
                        Email: <b>{props.orderEmail}</b>
                    </p>
                    <p>
                        Địa chỉ nhận hàng: <b>{props.orderAddress}</b>
                    </p>
                    {props.orderNote !== '' && (
                        <p>
                            Ghi chú cho DHT Group: <b>{props.orderNote}</b>
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ItemOrder;
