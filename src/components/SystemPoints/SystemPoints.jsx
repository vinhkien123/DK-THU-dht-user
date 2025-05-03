import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Button, Checkbox, Form, Input, Select } from 'antd';
import React, { useState } from 'react';
// import { useProfile } from '~/hooks/useProfile';
import { transfer, transferWallet } from '~/services/UserServices';
import { justNumbers } from '~/utils/justNumbers';
import { numberWithDots } from '~/utils/numberWithDots';

const SystemPoints = ({ profile }) => {
    const [form] = Form.useForm();
    const [status, setStatus] = useState({});

    const queryClient = useQueryClient();

    const mutation = useMutation({
        mutationFn: form.getFieldValue('walletName') !== 'wallet' ? transfer : transferWallet,
        onSuccess: () => {
            queryClient.refetchQueries(['profile']);
        },
    });

    const handleSubmit = async () => {
        const value = await form.validateFields();
        if (Number(form.getFieldValue('amount')) === 0) {
            setStatus({ validateStatus: 'error', errorMsg: 'Vui lòng nhập số điểm' });
        } else {
            if (form.getFieldValue('walletName') !== 'wallet') {
                if (profile[form.getFieldValue('walletName')] >= form.getFieldValue('amount')) {
                    mutation.mutate(value, {
                        onSuccess: () => {
                            form.resetFields();
                        },
                    });
                } else
                    setStatus({
                        validateStatus: 'error',
                        errorMsg: 'Bạn không đủ số dư trong ví để thực hiện giao dịch này',
                    });
            } else {
                if (profile.wallet_commission >= form.getFieldValue('amount')) {
                    mutation.mutate(
                        {
                            receiver: form.getFieldValue('receiver'),
                            fromWallet: 'wallet_commission',
                            toWallet: 'wallet_dht',
                            amount: form.getFieldValue('amount'),
                        },
                        {
                            onSuccess: () => {
                                form.resetFields();
                            },
                        },
                    );
                } else
                    setStatus({
                        validateStatus: 'error',
                        errorMsg: 'Bạn không đủ số dư trong ví để thực hiện giao dịch này',
                    });
                // showToast('Bạn không đủ số dư trong ví để thực hiện giao dịch này', 'error');
            }
        }
    };

    return (
        <div className="border-account-div">
            <h5 className="mb-3 text-decoration-underline">CHUYỂN ĐIỂM HỆ THỐNG</h5>
            <Form layout="vertical" form={form} className="d-flex flex-column gap-3">
                <Form.Item
                    label={<b>Tài khoản nhận</b>}
                    name="receiver"
                    rules={[{ required: true, message: 'Vui lòng nhập tài khoản nhận' }]}
                >
                    <Input placeholder="Nhập tài khoản nhận" name="receiver" />
                </Form.Item>
                <Form.Item
                    label={<b htmlFor="point">Hình thức</b>}
                    name="walletName"
                    rules={[{ required: true, message: 'Vui lòng chọn hình thức' }]}
                >
                    <Select placeholder="Chọn hình thức">
                        <Select.Option value="wallet_saving">Từ ví tiết kiệm đến ví tiết kiệm</Select.Option>
                        <Select.Option value="wallet_consuming">Từ ví tiêu dùng đến ví tiêu dùng</Select.Option>
                        <Select.Option value="wallet">Từ ví hoa hồng đến ví DHT</Select.Option>
                    </Select>
                </Form.Item>
                <Form.Item
                    label={<b>Nhập số điểm</b>}
                    name="amount"
                    rules={[{ required: true, message: 'Vui lòng nhập số điểm' }]}
                    validateStatus={status.validateStatus}
                    help={status.errorMsg}
                    getValueProps={(value) => ({
                        value: value > 0 ? numberWithDots(value) : '',
                    })}
                >
                    <Input
                        placeholder="Nhập số điểm"
                        name="amount"
                        onChange={(e) => {
                            form.setFieldsValue({ amount: justNumbers(e.target.value) });
                            setStatus({});
                        }}
                    />
                </Form.Item>
                <Form.Item
                    name="check"
                    valuePropName="checked"
                    rules={[
                        {
                            validator: (_, value) =>
                                value ? Promise.resolve() : Promise.reject(new Error('Vui lòng đồng ý để tiếp tục')),
                        },
                    ]}
                >
                    <Checkbox>
                        <b>Tôi đồng ý</b>
                    </Checkbox>
                </Form.Item>
                <Form.Item>
                    <Button
                        htmlType={profile.block === 1 ? 'button' : 'submit'}
                        className={`button-update ${profile.block === 1 ? 'block' : ''}`}
                        style={{ width: 'fit-content' }}
                        onClick={(e) => {
                            e.preventDefault();
                            profile?.block !== 1 && handleSubmit();
                        }}
                    >
                        <b>Chuyển điểm</b>
                    </Button>
                </Form.Item>
            </Form>
        </div>
    );
};

export default SystemPoints;
