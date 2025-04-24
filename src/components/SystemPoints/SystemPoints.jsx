import { useMutation, useQueryClient } from '@tanstack/react-query';
import React, { useState } from 'react';
// import { useProfile } from '~/hooks/useProfile';
import { transfer, transferWallet } from '~/services/UserServices';
import { justNumbers } from '~/utils/justNumbers';
import { numberWithDots } from '~/utils/numberWithDots';
import { showToast } from '~/utils/showToast';

const SystemPoints = ({ profile }) => {
    // const { data: profile } = useProfile();
    const [data, setData] = useState({
        receiver: '',
        walletName: 'wallet_saving',
        amount: 0,
    });
    const [check, setCheck] = useState(false);

    const handleData = (e) => {
        const { name, value } = e.target;
        setData((pre) => ({
            ...pre,
            [name]: name === 'amount' ? justNumbers(value) : value,
        }));
    };

    const queryClient = useQueryClient();

    const mutation = useMutation({
        mutationFn: data.walletName !== 'wallet' ? transfer : transferWallet,
        onSuccess: () => {
            queryClient.refetchQueries(['profile']);
        },
    });

    const handleSubmit = async () => {
        if (!check) {
            showToast('Vui lòng đồng ý để tiếp tục', 'error');
            return;
        }
        if (data.amount === 0 || data.receiver === '') {
            showToast('Nhập đủ thông tin', 'error');
            return;
        }
        if (data.walletName !== 'wallet') {
            if (profile[data.walletName] >= data.amount) {
                mutation.mutate(data, {
                    onSuccess: () => {
                        setData({
                            receiver: '',
                            walletName: 'wallet_saving',
                            amount: 0,
                        });
                        setCheck(false);
                    },
                });
            } else showToast('Bạn không đủ số dư trong ví để thực hiện giao dịch này', 'error');
        } else {
            if (profile.wallet_commission >= data.amount) {
                mutation.mutate(
                    {
                        receiver: data.receiver,
                        fromWallet: 'wallet_commission',
                        toWallet: 'wallet_dht',
                        amount: data.amount,
                    },
                    {
                        onSuccess: () => {
                            setData({
                                receiver: '',
                                walletName: 'wallet_saving',
                                amount: 0,
                            });
                            setCheck(false);
                        },
                    },
                );
            } else showToast('Bạn không đủ số dư trong ví để thực hiện giao dịch này', 'error');
        }
    };

    return (
        <div className="border-account-div">
            <h5 className="mb-3 text-decoration-underline">CHUYỂN ĐIỂM HỆ THỐNG</h5>
            <form
                onSubmit={(e) => {
                    e.preventDefault();
                    profile?.block !== 1 && handleSubmit();
                }}
                className="d-flex flex-column gap-3"
            >
                <div className="input-item-column">
                    <label htmlFor="acc1">
                        Tài khoản nhận <span style={{ color: 'red' }}>*</span>
                    </label>
                    <input
                        type="text"
                        id="acc1"
                        placeholder="Nhập tài khoản nhận"
                        name="receiver"
                        value={data.receiver}
                        onChange={handleData}
                        className="input-decor"
                    />
                </div>
                <div className="input-item-column">
                    <label htmlFor="acc2">
                        Hình thức <span style={{ color: 'red' }}>*</span>
                    </label>
                    <select
                        id="acc2"
                        className="input-decor select-option"
                        name="walletName"
                        value={data.walletName}
                        onChange={handleData}
                    >
                        {/* {profile.config} */}
                        <option value="wallet_saving">
                            Từ ví tiết kiệm đến ví tiết kiệm
                            {/* (thu phí {profile?.config.transferWalletSavingFeePercent}%) */}
                        </option>
                        <option value="wallet_consuming">
                            Từ ví tiêu dùng đến ví tiêu dùng
                            {/* (thu phí{' '}
                            {profile?.config.transferWalletConsumingFeePercent}%) */}
                        </option>
                        <option value="wallet">
                            Từ ví hoa hồng đến ví DHT
                            {/* (thu phí{' '}
                            {profile?.config.transferWalletCommissionToWalletDHTFeePercent}%) */}
                        </option>
                    </select>
                </div>
                <div className="input-item-column">
                    <label htmlFor="acc3">
                        Nhập số điểm <span style={{ color: 'red' }}>*</span>
                    </label>
                    <input
                        type="text"
                        id="acc3"
                        placeholder="Nhập số điểm"
                        value={data.amount > 0 ? numberWithDots(data.amount) : ''}
                        name="amount"
                        onChange={handleData}
                        className="input-decor"
                    />
                </div>
                <div className="d-flex align-items-center gap-1">
                    <input
                        type="checkbox"
                        name="checksys"
                        id="checksys"
                        value={check}
                        checked={check}
                        onChange={() => setCheck((pre) => !pre)}
                    />
                    <label htmlFor="checksys">
                        <b>Tôi đồng ý</b>
                    </label>
                </div>
                <button
                    type="submit"
                    className={`button-update ${profile.block === 1 ? 'block' : ''}`}
                    style={{ width: 'fit-content' }}
                >
                    <b>Chuyển điểm</b>
                </button>
            </form>
        </div>
    );
};

export default SystemPoints;
