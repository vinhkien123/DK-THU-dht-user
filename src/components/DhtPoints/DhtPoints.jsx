import React, { useState } from 'react';
import { IoMdCopy } from 'react-icons/io';
import { IoCheckmarkDone } from 'react-icons/io5';
// import { useSelector } from 'react-redux';
import { useCopy } from '~/hooks/useCopy';
import { useProfile } from '~/hooks/useProfile';
import { depositBank } from '~/services/BankServices';
import { justNumbers } from '~/utils/justNumbers';
import { numberWithDots } from '~/utils/numberWithDots';
import Loading from '../Loading/Loading';
import { Button, Checkbox, Form, Input } from 'antd';
import useScrollToHashElement from '~/hooks/useScrollToHashElement';

const DhtPoints = () => {
    const { data: profile } = useProfile();
    const [form] = Form.useForm();
    const [change, setChange] = useState(false);
    const [info, setInfo] = useState();
    const { copy, handleCopy } = useCopy();
    const [status, setStatus] = useState({});
    // const point = Form.useWatch('point', form);
    useScrollToHashElement(10);

    // console.log(form.getFieldValue('point'));

    // useEffect(() => {
    //     const fetch = async () => {
    //         if (profile && form.getFieldValue('point')) {
    //             const data = await depositBank();
    //             setInfo({
    //                 ...data,
    //                 img: data.img
    //                     .replace('AMOUNT', Number(form.getFieldValue('point')))
    //                     .replace('CONTENT', `DHT${profile.phone}`)
    //                     .replace('CONTENT', data.accountName),
    //             });
    //         }
    //     };
    //     fetch();
    // }, [point, profile, form]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        await form.validateFields();
        if (Number(form.getFieldValue('point')) === 0) {
            setStatus({ validateStatus: 'error', errorMsg: 'Vui lòng nhập số điểm' });
        } else {
            const data = await depositBank();
            setInfo({
                ...data,
                img: data.img
                    .replace('AMOUNT', Number(form.getFieldValue('point')))
                    .replace('CONTENT', `DHT${profile.phone}`)
                    .replace('CONTENT', data.accountName),
            });
            setChange(true);
        }
        // console.log('bb', form.getFieldValue('point'));
    };

    return (
        <div className="border-account-div" id="dht-point">
            <h5 className="mb-3">NẠP ĐIỂM DHT</h5>
            {change && info ? (
                <div>
                    <h4>Xác nhận nạp</h4>
                    <p>Số tiền cần nạp: {numberWithDots(form.getFieldValue('point'))}đ</p>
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
                            form.resetFields();
                        }}
                    >
                        <b>Hoàn thành</b>
                    </div>
                </div>
            ) : (
                <div>
                    <Form layout="vertical" form={form} className="d-flex flex-column gap-3">
                        <Form.Item
                            label={<b>Nhập số điểm</b>}
                            name="point"
                            rules={[{ required: true, message: 'Vui lòng nhập số điểm' }]}
                            validateStatus={status.validateStatus}
                            help={status.errorMsg}
                            getValueProps={(value) => ({
                                value: value > 0 ? numberWithDots(value) : '',
                            })}
                        >
                            <Input
                                placeholder="Nhập số điểm (1 DHT = 1đ)"
                                name="point"
                                onChange={(e) => {
                                    form.setFieldsValue({ point: justNumbers(e.target.value) });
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
                                htmlType="submit"
                                className="button-update"
                                style={{ width: 'fit-content' }}
                                onClick={handleSubmit}
                            >
                                <b>Chuyển khoản</b>
                            </Button>
                        </Form.Item>
                    </Form>
                </div>
            )}
        </div>
    );
};

export default DhtPoints;
