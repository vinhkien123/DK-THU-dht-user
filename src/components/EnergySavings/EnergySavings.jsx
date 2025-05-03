import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Button, Checkbox, Form, Input } from 'antd';
import React, { useState } from 'react';
import { claimExtraCashback } from '~/services/UserServices';
import { justNumbers } from '~/utils/justNumbers';
import { numberWithDots } from '~/utils/numberWithDots';

const EnergySavings = ({ profile }) => {
    const [form] = Form.useForm();
    const [status, setStatus] = useState({});

    const queryClient = useQueryClient();

    const mutation = useMutation({
        mutationFn: claimExtraCashback,
        onSuccess: () => {
            queryClient.refetchQueries(['profile']);
        },
    });

    const handleSubmit = async () => {
        const value = await form.validateFields();
        if (Number(form.getFieldValue('amount')) === 0) {
            setStatus({ validateStatus: 'error', errorMsg: 'Vui lòng nhập số điểm' });
        } else {
            if (profile.wallet_saving >= form.getFieldValue('amount')) {
                mutation.mutate(value, {
                    onSuccess: () => {
                        form.resetFields();
                    },
                });
            } else {
                setStatus({
                    validateStatus: 'error',
                    errorMsg: 'Bạn không đủ số dư trong ví để thực hiện giao dịch này',
                });
            }
        }
    };

    return (
        <div>
            <div className="border-account-div">
                <h5 className="mb-3 text-decoration-underline">KÍCH HOẠT NĂNG LƯỢNG HOÀN ĐIỂM TIẾT KIỆM</h5>
                <Form
                    layout="vertical"
                    form={form}
                    // onSubmit={(e) => {
                    //     e.preventDefault();
                    //     profile?.block !== 1 && handleSubmit();
                    // }}
                    className="d-flex flex-column gap-3"
                >
                    {/* <div className="input-item-column">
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
                    </div> */}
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
                                    value
                                        ? Promise.resolve()
                                        : Promise.reject(new Error('Vui lòng đồng ý để tiếp tục')),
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
        </div>
    );
};

export default EnergySavings;
