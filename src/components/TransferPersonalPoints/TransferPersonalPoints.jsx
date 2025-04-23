import { useMutation, useQueryClient } from '@tanstack/react-query';
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { selfTransfer } from '~/services/UserServices';
import { justNumbers } from '~/utils/justNumbers';
import { numberWithDots } from '~/utils/numberWithDots';
import { showToast } from '~/utils/showToast';

const TransferPersonalamounts = ({ title, selectOptions, fromWallet, profile }) => {
    const [amount, setAmount] = useState(0);
    const [toWallet, setToWallet] = useState(selectOptions[0].value);
    const [divShow, setDivShow] = useState();
    const [check, setCheck] = useState(false);

    const queryClient = useQueryClient();

    const handleToWallet = (e) => {
        const value = e.target.value;
        setToWallet(value);
        console.log(value);

        if (value !== 'bank_account') {
            setDivShow();
        } else {
            if (profile.bank === null) {
                setDivShow(() => {
                    return (
                        <div className="d-flex gap-2">
                            <p style={{ color: 'var(--button-color)' }}>Bạn vẫn chưa cập nhật tài khoản ngân hàng!</p>
                            <Link to={'/account/edit-account#bank-info'}>Cập nhật ngay</Link>
                        </div>
                    );
                });
            } else {
                setDivShow(() => {
                    return (
                        <ul>
                            <li>
                                Ngân hàng: <b>{profile.bank.bankRawData.shortName}</b>
                            </li>
                            <li>
                                Số tài khoản: <b>{profile.bank.bankAccount}</b>
                            </li>
                            <li>
                                Chủ tài khoản: <b>{profile.bank.bankHolder}</b>
                            </li>
                            {profile.bank.bankBranch && (
                                <li>
                                    Chi nhánh: <b>{profile.bank.bankBranch}</b>
                                </li>
                            )}
                            <Link to={'/account/edit-account#bank-info'}>Cập nhật</Link>
                        </ul>
                    );
                });
            }
        }
    };

    const mutation = useMutation({
        mutationFn: selfTransfer,
        onSuccess: () => {
            queryClient.refetchQueries(['profile']);
        },
    });

    // console.log(fromWallet);
    const handleSubmit = () => {
        if (!check) {
            showToast('Vui lòng đồng ý để tiếp tục', 'error');
            return;
        }
        if (amount === 0) {
            showToast('Nhập đủ thông tin', 'error');
            return;
        }

        if (profile[fromWallet] >= amount) {
            mutation.mutate(
                { fromWallet, toWallet, amount },
                {
                    onSuccess: () => {
                        setAmount(0);
                        setToWallet(selectOptions[0].value);
                        setDivShow();
                        setCheck(false);
                    },
                },
            );
        } else {
            showToast('Bạn không đủ số dư trong ví để thực hiện giao dịch này', 'error');
        }
    };

    return (
        <div className="border-account-div">
            <h5 className="mb-3 text-decoration-underline">{title}</h5>
            <form
                onSubmit={(e) => {
                    e.preventDefault();
                    profile?.block !== 1 && handleSubmit();
                }}
                className="d-flex flex-column gap-3"
            >
                <div className="input-item-column">
                    <label htmlFor={`${fromWallet}-amout`}>
                        Nhập số điểm <span style={{ color: 'red' }}>*</span>
                    </label>
                    <input
                        type="text"
                        id={`${fromWallet}-amout`}
                        placeholder="Nhập số điểm"
                        className="input-decor"
                        value={amount > 0 ? numberWithDots(amount) : ''}
                        onChange={(e) => setAmount(justNumbers(e.target.value))}
                    />
                </div>
                <div className="input-item-column">
                    <label htmlFor={`${fromWallet}-select`}>
                        Chuyển điểm về <span style={{ color: 'red' }}>*</span>
                    </label>
                    <select
                        id={`${fromWallet}-select`}
                        className="input-decor select-option"
                        value={toWallet}
                        onChange={handleToWallet}
                    >
                        {selectOptions.map(({ value, label }, index) => (
                            <option key={index} value={value}>
                                {label}
                            </option>
                        ))}
                    </select>
                </div>
                {divShow}
                <div className="d-flex align-items-center gap-1">
                    <input
                        type="checkbox"
                        name=""
                        id={`${fromWallet}-check`}
                        value={check}
                        checked={check}
                        onChange={() => setCheck((pre) => !pre)}
                    />
                    <label htmlFor={`${fromWallet}-check`}>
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

export default TransferPersonalamounts;
