import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Button, Checkbox, Form, Input, Select } from 'antd';
import dayjs from 'dayjs';
import React, { useEffect, useState } from 'react';
import { Table } from 'react-bootstrap';
import images from '~/assets/images';
import Limit from '~/components/Limit/Limit';
import Loading from '~/components/Loading/Loading';
import Pagination from '~/components/Pagination/Pagination';
import WalletItem from '~/components/WalletItem/WalletItem';
import { useProfile } from '~/hooks/useProfile';
import { buyShare, historyData, sharePrice } from '~/services/UserServices';
import { currencyFormat } from '~/utils/currencyFormat';
import { justNumbers } from '~/utils/justNumbers';
import { numberWithDots } from '~/utils/numberWithDots';

const EquityPage = () => {
    const [form] = Form.useForm();
    const { data: profile } = useProfile();
    const [share, setShare] = useState(0);
    const [status, setStatus] = useState({});
    const number = Form.useWatch('numberOfShare', form);
    const [limit, setLimit] = useState(20);
    const [page, setPage] = useState(1);

    const {
        data: history,
        isLoading,
        // isError,
    } = useQuery({
        queryKey: ['walletHistory', limit, page],
        queryFn: () => historyData('buyShare', limit, page),
        keepPreviousData: true,
        // staleTime: 5 * 60 * 1000,
        suspense: true,
    });

    useEffect(() => {
        const fetch = async () => {
            const data = await sharePrice();
            setShare(data);
        };
        fetch();
    }, []);

    const queryClient = useQueryClient();

    const mutation = useMutation({
        mutationFn: buyShare,
        onSuccess: () => {
            queryClient.refetchQueries(['profile']);
        },
    });

    const handleSubmit = async () => {
        const value = await form.validateFields();
        if (Number(form.getFieldValue('numberOfShare')) === 0) {
            setStatus({ validateStatus: 'error', errorMsg: 'Vui lòng nhập số lượng' });
        } else {
            if (profile[form.getFieldValue('wallet')] >= share * form.getFieldValue('numberOfShare')) {
                mutation.mutate(value, {
                    onSuccess: () => {
                        form.resetFields();
                    },
                });
            } else
                setStatus({
                    validateStatus: 'error',
                    errorMsg: 'Bạn không đủ số dư trong ví để thực hiện mua cổ phần',
                });
        }
    };

    if (isLoading) {
        return <Loading />;
    }

    return (
        <div className="motion equity-div">
            <h5>Cổ phần</h5>
            <hr />
            <div className="equity-head1">
                <WalletItem img={images.share} type="" name="Số cổ phần hiện tại" point={profile.share} />
            </div>
            <hr className="my-5" />
            <div className="equity-head2">
                <div className="border-account-div">
                    <h5 className="mb-3">MUA CỔ PHẦN</h5>
                    <div>
                        <Form layout="vertical" form={form} className="d-flex flex-column gap-3">
                            <Form.Item
                                label={<b>Nhập số lượng cổ phần</b>}
                                name="numberOfShare"
                                rules={[{ required: true, message: 'Vui lòng nhập số lượng cổ phần' }]}
                                validateStatus={status.validateStatus}
                                help={status.errorMsg}
                                getValueProps={(value) => ({
                                    value: value > 0 ? numberWithDots(value) : '',
                                })}
                            >
                                <Input
                                    placeholder="Nhập số lượng cổ phần"
                                    name="numberOfShare"
                                    onChange={(e) => {
                                        form.setFieldsValue({ numberOfShare: Number(justNumbers(e.target.value)) });
                                        setStatus({});
                                    }}
                                />
                            </Form.Item>
                            <ul>
                                <li>
                                    Đơn giá:
                                    <b> {numberWithDots(share)} điểm / cổ phần</b>
                                </li>
                                <li>
                                    Tổng số điểm cần thanh toán:{' '}
                                    <b>{numberWithDots(share * (number ? number : 0))} điểm</b>
                                </li>
                            </ul>
                            <Form.Item
                                label={<b>Ví</b>}
                                name="wallet"
                                rules={[{ required: true, message: 'Vui lòng chọn ví' }]}
                            >
                                <Select placeholder="Chọn ví" onChange={() => setStatus({})}>
                                    <Select.Option value="wallet_commission">Ví hoa hồng</Select.Option>
                                    <Select.Option value="wallet_shopping">Ví mua hàng</Select.Option>
                                </Select>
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
                                    <b>Mua cổ phần</b>
                                </Button>
                            </Form.Item>
                        </Form>
                    </div>
                </div>
            </div>
            <hr className="mt-5" />
            <div className="motion">
                <div className="d-flex justify-content-between align-items-center">
                    <h5>Lịch sử mua cổ phần</h5>
                    {history?.array.length > 0 && (
                        <Limit
                            limit={limit}
                            onLimit={(value) => {
                                setLimit(value);
                                setPage(1);
                            }}
                            type="trang"
                        />
                    )}
                </div>
                {history?.array.length > 0 ? (
                    <div>
                        <Table bordered striped className="text-center table-tab motion">
                            <thead>
                                <tr>
                                    <th>Thời gian</th>
                                    <th>Số lượng cổ phần</th>
                                    <th>Đơn giá</th>
                                    <th>Số tiền thanh toán</th>
                                    <th>Ví</th>
                                    {/* <th>Nội dung</th> */}
                                    {/* <th>Số dư cuối</th> */}
                                </tr>
                            </thead>
                            <tbody>
                                {history?.array.map((item) => (
                                    <tr key={item.id}>
                                        <td>{dayjs(item.created_at).format('hh:mm DD/MM/YYYY')}</td>
                                        <td>{item.numberOfShare}</td>
                                        <td className="text-end">{currencyFormat(item.sharePrice)}</td>
                                        <td className="text-end">
                                            <p
                                                style={{
                                                    color: item.amount > 0 ? 'var(--text-primary)' : 'var(--cancel)',
                                                }}
                                            >
                                                {currencyFormat(item.amount)}
                                            </p>
                                        </td>
                                        <td className="text-center">
                                            {item.wallet === 'wallet_commission' ? 'Ví hoa hồng' : 'Ví mua hàng'}
                                        </td>
                                        {/* <td className="text-start">{item.note}</td> */}
                                        {/* <td className="text-end">{currencyFormat(item.log.amountAfter)}</td> */}
                                    </tr>
                                ))}
                            </tbody>
                        </Table>
                        <div className="d-flex flex-column gap-3 motion">
                            {history?.array.map((item) => (
                                <Table key={item.id} bordered className="table-mobile motion">
                                    <tbody>
                                        <tr>
                                            <th className="th-color">Thời gian</th>
                                            <td>{dayjs(item.created_at).format('hh:mm DD/MM/YYYY')}</td>
                                        </tr>
                                        <tr>
                                            <th className="th-color">Số lượng cổ phần</th>
                                            <td>{item.numberOfShare}</td>
                                        </tr>
                                        <tr>
                                            <th className="th-color">Đơn giá</th>
                                            <td>{currencyFormat(item.sharePrice)}</td>
                                        </tr>
                                        <tr>
                                            <th className="th-color">Số tiền thanh toán</th>
                                            <td>
                                                <p
                                                    style={{
                                                        color:
                                                            item.amount > 0 ? 'var(--text-primary)' : 'var(--cancel)',
                                                    }}
                                                >
                                                    {currencyFormat(item.amount)}
                                                </p>
                                            </td>
                                        </tr>
                                        <tr>
                                            <th className="th-color">Ví</th>
                                            <td>
                                                {item.wallet === 'wallet_commission' ? 'Ví hoa hồng' : 'Ví mua hàng'}
                                            </td>
                                        </tr>
                                        {/* <tr>
                                            <th className="th-color">Nội dung</th>
                                            <td>{item.note}</td>
                                        </tr> */}
                                        {/* <tr>
                                            <th className="th-color">Số dư cuối</th>
                                            <td>{currencyFormat(item.log.amountAfter)}</td>
                                        </tr> */}
                                    </tbody>
                                </Table>
                            ))}
                        </div>
                        <Pagination
                            length={history?.total}
                            limit={limit}
                            onCurrentPage={(value) => setPage(value)}
                            currentPage={page}
                        />
                    </div>
                ) : (
                    <div className="mt-3 d-flex flex-column align-items-center mt-5">
                        <img src={images.noproducts} style={{ height: '100px', width: 'auto' }} alt="" />
                        <h5 className="text-center mt-3">Không có giao dịch nào</h5>
                    </div>
                )}
            </div>
        </div>
    );
};

export default EquityPage;
