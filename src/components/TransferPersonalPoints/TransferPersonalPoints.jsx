import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Button, Checkbox, Form, Input, Select } from 'antd';
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { selfTransfer } from '~/services/UserServices';
import { justNumbers } from '~/utils/justNumbers';
import { numberWithDots } from '~/utils/numberWithDots';

const TransferPersonalamounts = ({ title, selectOptions, fromWallet, profile }) => {
    const [divShow, setDivShow] = useState(false);
    const [form] = Form.useForm();
    const [status, setStatus] = useState({});
    const [block, setBlock] = useState(false);

    const queryClient = useQueryClient();

    useEffect(() => {
        fromWallet === 'pendingCommission' && form.setFieldsValue({ toWallet: selectOptions[0].value });
    }, [form, fromWallet, selectOptions]);

    const handleToWallet = (value) => {
        form.setFieldsValue({ toWallet: value });

        if (value !== 'bank_account') {
            setDivShow(false);
        } else {
            setDivShow(true);
        }
    };

    const handlePoint = (value) => {
        if (Number(value.replace(/\./g, '')) < 100000 || Number(value.replace(/\./g, '')) > 9990000) {
            setBlock(true);
        } else {
            setBlock(false);
        }
    };

    const mutation = useMutation({
        mutationFn: selfTransfer,
        onSuccess: () => {
            queryClient.refetchQueries(['profile']);
        },
    });

    // console.log(fromWallet);
    const handleSubmit = async () => {
        const value = await form.validateFields();
        if (Number(form.getFieldValue('amount')) === 0) {
            setStatus({ validateStatus: 'error', errorMsg: 'Vui lòng nhập số điểm' });
        } else {
            if (profile[fromWallet] >= form.getFieldValue('amount')) {
                mutation.mutate(
                    { fromWallet, ...value },
                    {
                        onSuccess: () => {
                            form.resetFields();
                            setDivShow();
                        },
                    },
                );
            } else {
                setStatus({
                    validateStatus: 'error',
                    errorMsg: 'Bạn không đủ số dư trong ví để thực hiện giao dịch này',
                });
            }
        }
    };
    console.log(form.getFieldValue('amount'));

    return (
        <div className="border-account-div">
            <h5 className="mb-3">{title}</h5>
            <Form layout="vertical" form={form} className="d-flex flex-column gap-3">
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
                            form.getFieldValue('toWallet') === 'bank_account' && handlePoint(e.target.value);
                            form.setFieldsValue({ amount: justNumbers(e.target.value) });
                            setStatus({});
                        }}
                    />
                </Form.Item>

                <p className={`div-show-transfer ${divShow ? 'show' : ''}`}>
                    Giới hạn chuyển điểm về tài khoản ngân hàng: từ 100.000 điểm đến 9.990.000 điểm / giao dịch
                </p>
                <div className="d-flex flex-column gap-2">
                    <Form.Item
                        label={<b htmlFor="point">Chuyển điểm về</b>}
                        name="toWallet"
                        rules={[{ required: true, message: 'Vui lòng chọn ví' }]}
                    >
                        <Select
                            placeholder="Chọn ví"
                            onChange={(e) => {
                                handleToWallet(e);
                                e === 'bank_account'
                                    ? form.getFieldValue('amount') < 100000 ||
                                      form.getFieldValue('amount') > 9990000 ||
                                      !form.getFieldValue('amount')
                                        ? setBlock(true)
                                        : setBlock(false)
                                    : setBlock(false);
                            }}
                            defaultValue={fromWallet === 'pendingCommission' ? selectOptions[0].label : null}
                        >
                            {selectOptions.map((item) => (
                                <Select.Option key={item.value} value={item.value}>
                                    {item.label}
                                </Select.Option>
                            ))}
                        </Select>
                    </Form.Item>
                    <div className={`div-show-transfer ${divShow ? 'show' : ''}`}>
                        {profile.bank === null ? (
                            <div className="d-flex gap-2">
                                <p style={{ color: 'var(--button-color)' }}>
                                    Bạn vẫn chưa cập nhật tài khoản ngân hàng!
                                </p>
                                <Link to={'/account/edit-account#bank-info'}>Cập nhật ngay</Link>
                            </div>
                        ) : (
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
                        )}
                    </div>
                </div>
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
                        htmlType={profile.block === 1 || block ? 'button' : 'submit'}
                        className={`button-update ${profile.block === 1 || block ? 'block' : ''}`}
                        style={{ width: 'fit-content' }}
                        onClick={(e) => {
                            e.preventDefault();
                            profile?.block !== 1 && !block && handleSubmit();
                        }}
                    >
                        <b>Chuyển điểm</b>
                    </Button>
                </Form.Item>
            </Form>
        </div>
    );
};

export default TransferPersonalamounts;
