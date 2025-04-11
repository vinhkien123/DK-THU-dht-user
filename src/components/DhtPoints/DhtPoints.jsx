import React, { useEffect, useRef, useState } from 'react';
import { IoMdCopy } from 'react-icons/io';
import { IoCheckmarkDone } from 'react-icons/io5';
import { useSelector } from 'react-redux';
import { depositBank } from '~/services/BankServices';
import { justNumbers } from '~/utils/justNumbers';
import { numberWithDots } from '~/utils/numberWithDots';
import { showToast } from '~/utils/showToast';

const DhtPoints = () => {
    const user = useSelector((state) => state.auth.user);
    const [point, setPoint] = useState(0);
    const [change, setChange] = useState(false);
    const [info, setInfo] = useState();
    const [copy, setCopy] = useState(false);
    const timeout = useRef();

    useEffect(() => {
        const fetch = async () => {
            const data = await depositBank();
            setInfo({
                ...data,
                img: data.img
                    .replace('AMOUNT', point)
                    .replace('CONTENT', `DHT${user.phone}`)
                    .replace('CONTENT', data.accountName),
            });
        };
        fetch();
    }, [point, user]);

    const handleSubmit = (e) => {
        e.preventDefault();
        setChange(true);
    };

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(info.accountNumber);
            setCopy(true);

            if (timeout.current) {
                clearTimeout(timeout.current);
            }

            timeout.current = setTimeout(() => {
                setCopy(false);
            }, 2000);
        } catch (error) {
            showToast('Không thể sao chép!', 'error');
            console.log(error);
        }
    };
    console.log(typeof point);

    return (
        <div className="border-account-div">
            <h5 className="mb-3 text-decoration-underline">NẠP ĐIỂM DHT</h5>
            {change && info ? (
                <div>
                    <h4>Xác nhận nạp</h4>
                    <p>Số tiền cần nạp: {numberWithDots(point)}đ</p>
                    <div className="d-flex justify-content-between align-items-center">
                        <h5 className="my-3">Thông tin chuyển khoản</h5>
                        {copy ? (
                            <div className="d-flex align-items-center gap-1" style={{ cursor: 'pointer' }}>
                                <IoCheckmarkDone />
                                <p>Đã sao chép</p>
                            </div>
                        ) : (
                            <div
                                onClick={handleCopy}
                                className="d-flex align-items-center gap-1"
                                style={{ cursor: 'pointer' }}
                            >
                                <IoMdCopy />
                                <p>Sao chép STK</p>
                            </div>
                        )}
                    </div>
                    <div className="d-flex gap-2">
                        <ul>
                            <li>
                                <b>Ngân hàng:</b> {info.name}
                            </li>
                            <li>
                                <b>Chủ Tài Khoản:</b> {info.accountName}
                            </li>
                            <li>
                                <b>Số Tài Khoản:</b> {info.accountNumber}
                            </li>
                            <li>
                                <b>Nội dung CK:</b> DHT{user.phone}
                            </li>
                        </ul>
                        <img src={info.img} alt="" style={{ width: '150px', height: 'auto' }} />
                    </div>
                    <div
                        type="submit"
                        className="button-update mt-3"
                        style={{ width: 'fit-content' }}
                        onClick={() => {
                            setChange(false);
                            setPoint(0);
                        }}
                    >
                        <b>Hoàn thành</b>
                    </div>
                </div>
            ) : (
                <form onSubmit={handleSubmit} className="d-flex flex-column gap-3">
                    <div className="input-item-column">
                        <label htmlFor="dht">
                            Nhập số điểm <span style={{ color: 'red' }}>*</span>
                        </label>
                        <input
                            type="text"
                            placeholder="Nhập số điểm (1 DHT = 1đ)"
                            className="input-decor"
                            value={point > 0 ? numberWithDots(point) : ''}
                            required
                            onChange={(e) => setPoint(justNumbers(e.target.value))}
                            id="dht"
                        />
                    </div>
                    <div className="d-flex align-items-center gap-1">
                        <input type="checkbox" name="" id="checkdht" required />
                        <label htmlFor="checkdht">
                            <b>Tôi đồng ý</b>
                        </label>
                    </div>
                    <button type="submit" className="button-update" style={{ width: 'fit-content' }}>
                        <b>Chuyển khoản</b>
                    </button>
                </form>
            )}
        </div>
    );
};

export default DhtPoints;
