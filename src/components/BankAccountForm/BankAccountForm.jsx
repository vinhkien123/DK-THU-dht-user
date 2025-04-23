import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { banks } from '~/data';
import { updateBankInfo } from '~/services/UserServices';
import { justLetters } from '~/utils/justLetters';
import { justNumbers } from '~/utils/justNumbers';
import { showToast } from '~/utils/showToast';

const BankAccountForm = ({ profile }) => {
    const [data, setData] = useState({
        bankCode: '',
        bankAccount: '',
        bankHolder: '',
        bankBranch: '',
    });
    const [check, setCheck] = useState(false);
    const { hash } = useLocation();

    useEffect(() => {
        if (!hash) return;
        const el = document.querySelector(hash);
        if (el) {
            // console.log(el.getBoundingClientRect().top);
            const y = el.getBoundingClientRect().top + window.scrollY - 220;
            window.scrollTo({ top: y, behavior: 'smooth' });
        }
    }, [hash]);

    useEffect(() => {
        if (profile && profile.bank !== null) {
            setData({
                bankCode: profile.bank.bankCode,
                bankAccount: profile.bank.bankAccount,
                bankHolder: profile.bank.bankHolder,
                bankBranch: profile.bank.bankBranch,
            });
        }
    }, [profile]);

    const handleData = (e) => {
        const { name, value } = e.target;
        setData((pre) => ({
            ...pre,
            [name]: name === 'bankHolder' ? justLetters(value) : name === 'bankAccount' ? justNumbers(value) : value,
        }));
    };

    const handleUpdate = async () => {
        if (!check) {
            showToast('Vui lòng xác nhận thông tin tài khoản ngân hàng', 'error');
        } else if (data.bankAccount === '' || data.bankAccount === '' || data.bankHolder === '') {
            showToast('Nhập đầy đủ thông tin', 'error');
        } else {
            await updateBankInfo(data);
        }
    };

    return (
        <div className="border-account-div" id="bank-info">
            <h5 className="mb-3 text-decoration-underline">CẬP NHẬT TÀI KHOẢN NGÂN HÀNG</h5>
            <div className="d-flex flex-column gap-3">
                <div className="input-item-column">
                    <label htmlFor="item3">
                        Ngân hàng <span style={{ color: 'red' }}>*</span>
                    </label>
                    <select
                        name="bankCode"
                        id="item3"
                        className="input-decor select-option"
                        value={data.bankCode}
                        onChange={handleData}
                    >
                        <option value="">---Chọn ngân hàng---</option>
                        {banks.map((item) => (
                            <option value={item.code}>{item.shortName}</option>
                        ))}
                    </select>
                    {/* <input type="text" id="item3" placeholder="Nhập tên ngân hàng" className="input-decor" /> */}
                </div>
                <div className="input-item-column">
                    <label htmlFor="item1">
                        Số tài khoản <span style={{ color: 'red' }}>*</span>
                    </label>
                    <input
                        type="text"
                        id="item1"
                        placeholder="Nhập số tài khoản"
                        className="input-decor"
                        value={data.bankAccount}
                        name="bankAccount"
                        onChange={handleData}
                    />
                </div>
                <div className="input-item-column">
                    <label htmlFor="item2">
                        Chủ tài khoản <span style={{ color: 'red' }}>*</span>
                    </label>
                    <input
                        type="text"
                        id="item2"
                        placeholder="Nhập chủ tài khoản"
                        className="input-decor"
                        name="bankHolder"
                        value={data.bankHolder.toUpperCase()}
                        onChange={handleData}
                    />
                </div>
                <div className="input-item-column">
                    <label htmlFor="item4">Chi nhánh ngân hàng</label>
                    <input
                        type="text"
                        id="item4"
                        placeholder="Nhập chi nhánh ngân hàng"
                        className="input-decor"
                        name="bankBranch"
                        value={data.bankBranch}
                        onChange={handleData}
                    />
                </div>
                <div className="d-flex align-items-center gap-1">
                    <input
                        type="checkbox"
                        name="checkbank"
                        id="checkbank"
                        value={check}
                        onChange={() => setCheck((pre) => !pre)}
                    />
                    <label htmlFor="checkbank">
                        <b>Tôi xác nhận thông tin tài khoản ngân hàng trên là đúng</b>
                    </label>
                </div>

                <div
                    className={`button-update ${profile.block === 1 ? 'block' : ''}`}
                    onClick={() => profile.block !== 1 && handleUpdate()}
                    style={{ width: 'fit-content' }}
                >
                    <b>Cập nhật</b>
                </div>
            </div>
        </div>
    );
};

export default BankAccountForm;
