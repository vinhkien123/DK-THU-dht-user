import React, { useEffect, useState } from 'react';
import { IoMdCopy } from 'react-icons/io';
import { IoCheckmarkDone } from 'react-icons/io5';
// import { useSelector } from 'react-redux';
import { useCopy } from '~/hooks/useCopy';
import { useProfile } from '~/hooks/useProfile';
import { depositBank } from '~/services/BankServices';
import { justNumbers } from '~/utils/justNumbers';
import { numberWithDots } from '~/utils/numberWithDots';
import { showToast } from '~/utils/showToast';
import Loading from '../Loading/Loading';
import ImgLoad from '../ImgLoad/ImgLoad';

const DhtPoints = () => {
    // const user = useSelector((state) => state.auth.user);
    const { data: profile } = useProfile();
    const [point, setPoint] = useState(0);
    const [change, setChange] = useState(false);
    const [info, setInfo] = useState();
    const { copy, handleCopy } = useCopy();
    const [check, setCheck] = useState(false);

    useEffect(() => {
        const fetch = async () => {
            if (profile) {
                const data = await depositBank();
                setInfo({
                    ...data,
                    img: data.img
                        .replace('AMOUNT', point)
                        .replace('CONTENT', `DHT${profile.phone}`)
                        .replace('CONTENT', data.accountName),
                });
            }
        };
        fetch();
    }, [point, profile]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!check) {
            showToast('Vui lòng đồng ý để tiếp tục', 'error');
        } else if (point === 0) {
            showToast('Nhập đủ thông tin', 'error');
        } else setChange(true);
    };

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
                                onClick={() => handleCopy(info.accountNumber)}
                                className="d-flex align-items-center gap-1"
                                style={{ cursor: 'pointer' }}
                            >
                                <IoMdCopy />
                                <p>Sao chép STK</p>
                            </div>
                        )}
                    </div>
                    {info ? (
                        <div className="d-flex gap-2 info-bank">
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
                                    <b>Nội dung CK:</b> DHT{profile?.phone}
                                </li>
                                <li>
                                    <b>Ghi chú:</b> Vui lòng chuyển khoản đúng số tiền và nội dung
                                </li>
                            </ul>
                            <img src={info.img} alt="" style={{ width: '150px', height: 'auto' }} />
                        </div>
                    ) : (
                        <Loading />
                    )}
                    <div
                        type="submit"
                        className="button-update mt-3"
                        style={{ width: 'fit-content' }}
                        onClick={() => {
                            setChange(false);
                            setPoint(0);
                            setCheck(false);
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
                            // required
                            onChange={(e) => setPoint(justNumbers(e.target.value))}
                            id="dht"
                        />
                    </div>
                    <div className="d-flex align-items-center gap-1">
                        <input
                            type="checkbox"
                            name="checksys"
                            id="checkdht"
                            value={check}
                            onChange={() => setCheck((pre) => !pre)}
                        />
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
