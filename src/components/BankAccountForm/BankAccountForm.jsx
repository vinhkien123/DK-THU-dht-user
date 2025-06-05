import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Button, Checkbox, Form, Input, Select } from 'antd';
import React, { useEffect, useRef, useState } from 'react';
// import { useLocation } from 'react-router-dom';
import { banks } from '~/data';
import useScrollToHashElement from '~/hooks/useScrollToHashElement';
import { sendOTPBank, updateBankInfo } from '~/services/UserServices';
import { justNumbers } from '~/utils/justNumbers';
import { nameBank } from '~/utils/nameBank';

const BankAccountForm = ({ profile }) => {
    const [form] = Form.useForm();
    const [countdown, setCountdown] = useState(30);
    const [showTime, setShowTime] = useState(false);
    // const { hash } = useLocation();
    useScrollToHashElement();
    const timerRef = useRef(null);
    const [loading, setLoading] = useState(false);
    const [notification, setNotification] = useState(false);

    // useEffect(() => {
    //     if (!hash) return;
    //     const el = document.querySelector(hash);
    //     if (el) {
    //         const y = el.getBoundingClientRect().top + window.scrollY - 220;
    //         window.scrollTo({ top: y, behavior: 'smooth' });
    //     }
    // }, [hash]);

    useEffect(() => {
        if (profile && profile.bank !== null) {
            form.setFieldsValue({
                bankCode: profile.bank.bankCode,
                bankAccount: profile.bank.bankAccount,
                bankHolder: profile.bank.bankHolder,
                bankBranch: profile.bank.bankBranch,
            });
        }
    }, [form, profile]);

    const queryClient = useQueryClient();

    const mutation = useMutation({
        mutationFn: updateBankInfo,
        onSuccess: () => {
            queryClient.refetchQueries(['profile']);
        },
    });

    const handleUpdate = async () => {
        setNotification(false);
        try {
            const valid = await form.validateFields();
            const { check, ...data } = valid;
            const value = await mutation.mutateAsync(data);
            if (value) {
                // form.setFieldsValue({ check: false });
                form.resetFields();
                setShowTime(false);
            }
        } catch (error) {
            console.error('Lỗi validate:', error);
        }
    };

    const handleOtp = async () => {
        if (loading) return;

        setLoading(true);

        try {
            const data = await sendOTPBank();
            if (data) {
                setShowTime(true);
                setNotification(true)

                if (timerRef.current) {
                    clearInterval(timerRef.current);
                    timerRef.current = null;
                }

                setCountdown(30);

                timerRef.current = setInterval(() => {
                    setCountdown((pre) => {
                        if (pre > 1) return pre - 1;

                        clearInterval(timerRef.current);
                        timerRef.current = null;
                        setShowTime(false);
                        return 0;
                    });
                }, 1000);
            }
        } catch (err) {
            console.error('Gửi OTP lỗi:', err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        return () => clearInterval(timerRef.current);
    }, []);

    return (
        <div className="border-account-div" id="bank-info">
            <h5 className="mb-3">CẬP NHẬT TÀI KHOẢN NGÂN HÀNG</h5>
            <Form form={form} layout="vertical" className="d-flex flex-column gap-3">
                <Form.Item
                    label={<b>Ngân hàng</b>}
                    name="bankCode"
                    rules={[{ required: true, message: 'Vui lòng chọn ngân hàng' }]}
                >
                    <Select
                        showSearch
                        placeholder="Chọn Ngân hàng"
                        filterOption={(input, option) => option?.children?.toLowerCase().includes(input.toLowerCase())}
                        optionLabelProp="children"
                    >
                        {banks.map((item) => (
                            <Select.Option key={item.code} value={item.code}>
                                {item.shortName}
                            </Select.Option>
                        ))}
                    </Select>
                </Form.Item>
                <Form.Item
                    label={<b>Số tài khoản</b>}
                    name="bankAccount"
                    rules={[{ required: true, message: 'Vui lòng nhập số tài khoản' }]}
                >
                    <Input
                        placeholder="Nhập số tài khoản"
                        name="bankAccount"
                        onChange={(e) => {
                            form.setFieldsValue({ bankAccount: justNumbers(e.target.value) });
                        }}
                    />
                </Form.Item>
                <Form.Item
                    label={<b>Chủ tài khoản</b>}
                    name="bankHolder"
                    rules={[{ required: true, message: 'Vui lòng nhập chủ tài khoản' }]}
                >
                    <Input
                        placeholder="Nhập chủ tài khoản"
                        name="bankHolder"
                        onChange={(e) => {
                            form.setFieldsValue({ bankHolder: nameBank(e.target.value) });
                        }}
                    />
                </Form.Item>
                <Form.Item label={<b>Chi nhánh ngân hàng</b>} name="bankBranch">
                    <Input
                        placeholder="Nhập chi nhánh ngân hàng"
                        name="bankBranch"
                        onChange={(e) => {
                            form.setFieldsValue({ bankBranch: e.target.value });
                        }}
                    />
                </Form.Item>
                <div className="d-flex align-items-start gap-3 justify-content-between">
                    <Form.Item
                        label={<b>Mã OTP</b>}
                        name="otp"
                        style={{ flex: 1 }}
                        rules={[{ required: true, message: 'Vui lòng nhập mã OTP' }]}
                    >
                        <Input
                            placeholder="Nhập mã OTP"
                            name="otp"
                            onChange={(e) => {
                                form.setFieldsValue({ otp: e.target.value });
                            }}
                        />
                    </Form.Item>
                    <Form.Item label={<span style={{ visibility: 'hidden' }}>Gửi mã</span>}>
                        <Button
                            loading={loading}
                            className={`button-update ${showTime ? 'block' : ''}`}
                            style={{ width: 'fit-content' }}
                            onClick={handleOtp}
                        >
                            <b>Gửi mã</b>
                        </Button>
                    </Form.Item>
                </div>
                <div style={{ fontSize: '0.95rem' }}>
                    <p className={notification ? 'time' : 'hidden-time'}>
                        Mã đã được gửi đến email của bạn. Vui lòng kiểm tra email để tiếp tục.
                    </p>
                    <p className={showTime ? 'time' : 'hidden-time'}>
                        Chưa nhận được mã? Gửi lại mã sau <b>{countdown}</b> giây.
                    </p>
                </div>
                <Form.Item
                    name="check"
                    valuePropName="checked"
                    rules={[
                        {
                            validator: (_, value) =>
                                value
                                    ? Promise.resolve()
                                    : Promise.reject(new Error('Vui lòng xác nhận thông tin tài khoản ngân hàng')),
                        },
                    ]}
                >
                    <Checkbox>Tôi xác nhận thông tin tài khoản ngân hàng trên là đúng</Checkbox>
                </Form.Item>
                <Form.Item>
                    <Button
                        className={`button-update ${profile.block === 1 ? 'block' : ''}`}
                        onClick={() => profile.block !== 1 && handleUpdate()}
                        style={{ width: 'fit-content' }}
                    >
                        <b>Cập nhật</b>
                    </Button>
                </Form.Item>
            </Form>
        </div>
    );
};

export default BankAccountForm;
