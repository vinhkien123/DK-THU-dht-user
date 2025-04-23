import { useMutation, useQueryClient } from '@tanstack/react-query';
import React, { useState } from 'react';
import { claimExtraCashback } from '~/services/UserServices';
import { justNumbers } from '~/utils/justNumbers';
import { numberWithDots } from '~/utils/numberWithDots';
import { showToast } from '~/utils/showToast';

const EnergySavings = ({ profile }) => {
    const [check, setCheck] = useState(false);
    const [amount, setAmount] = useState(0);

    const queryClient = useQueryClient();

    const mutation = useMutation({
        mutationFn: claimExtraCashback,
        onSuccess: () => {
            queryClient.refetchQueries(['profile']);
        },
    });

    const handleSubmit = () => {
        if (!check) {
            showToast('Vui lòng đồng ý để tiếp tục', 'error');
            return;
        }
        if (amount === 0) {
            showToast('Nhập đủ thông tin', 'error');
            return;
        }

        if (profile.wallet_saving >= amount) {
            mutation.mutate(
                { amount },
                {
                    onSuccess: () => {
                        setAmount(0);
                        setCheck(false);
                    },
                },
            );
        } else {
            showToast('Bạn không đủ số dư trong ví để thực hiện giao dịch này', 'error');
        }
    };

    return (
        <div>
            <div className="border-account-div">
                <h5 className="mb-3 text-decoration-underline">KÍCH HOẠT NĂNG LƯỢNG HOÀN ĐIỂM TIẾT KIỆM</h5>
                <form
                    onSubmit={(e) => {
                        e.preventDefault();
                        profile?.block !== 1 && handleSubmit();
                    }}
                    className="d-flex flex-column gap-3"
                >
                    <div className="input-item-column">
                        <label htmlFor="ener">
                            Nhập số điểm <span style={{ color: 'red' }}>*</span>
                        </label>
                        <input
                            type="text"
                            id="ener"
                            placeholder={`Về ví hoa hồng (hoàn lại ${profile?.config.extraCashbackPercent}%)`}
                            className="input-decor"
                            value={amount > 0 ? numberWithDots(amount) : ''}
                            onChange={(e) => setAmount(justNumbers(e.target.value))}
                        />
                    </div>
                    <div className="d-flex align-items-center gap-1">
                        <input
                            type="checkbox"
                            name=""
                            id="checkener"
                            checked={check}
                            value={check}
                            onChange={() => setCheck((pre) => !pre)}
                        />
                        <label htmlFor="checkener">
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
        </div>
    );
};

export default EnergySavings;
