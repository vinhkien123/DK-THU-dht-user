import { useQuery } from '@tanstack/react-query';
import { Select } from 'antd';
import dayjs from 'dayjs';
import React, { useState } from 'react';
import { Table } from 'react-bootstrap';
import Swal from 'sweetalert2';
import images from '~/assets/images';
import Limit from '~/components/Limit/Limit';
import Loading from '~/components/Loading/Loading';
import Pagination from '~/components/Pagination/Pagination';
import { statusTransaction } from '~/constants';
// import { useProfile } from '~/hooks/useProfile';
import { historyData, userCancelWithdraw } from '~/services/UserServices';
import { currencyFormat } from '~/utils/currencyFormat';

const TransactionHistory = () => {
    const [wallet, setWallet] = useState('deposit');
    const [limit, setLimit] = useState(20);
    const [page, setPage] = useState(1);
    // const [data, setData] = useState([]);
    // const {data: profile} = useProfile()

    const {
        data: TransactionHistory,
        isLoading,
        refetch,
        // isError,
    } = useQuery({
        queryKey: ['transactionHistory', wallet, limit, page],
        queryFn: () => historyData(wallet, limit, page),
        keepPreviousData: true,
        // staleTime: 5 * 60 * 1000,
        suspense: true,
    });

    const handleCancel = async (id) => {
        Swal.fire({
            title: 'Bạn có chắc muốn huỷ giao dịch này?',
            showDenyButton: true,
            confirmButtonText: 'Đồng ý',
            denyButtonText: `Đóng`,
            confirmButtonColor: 'var(--primary)',
        }).then(async (result) => {
            if (result.isConfirmed) {
                await userCancelWithdraw({ id });
                refetch();
            }
        });
    };

    if (isLoading) {
        return <Loading />;
    }

    return (
        <div className="wallet-history-div motion">
            <div className="d-flex justify-content-between align-items-center">
                <h5>Lịch sử giao dịch</h5>
                <div>
                    <Select
                        name=""
                        id=""
                        variant="underlined"
                        style={{ width: 'fit-content', minWidth: 250 }}
                        value={wallet}
                        onChange={(e) => {
                            setWallet(e);
                            setPage(1);
                        }}
                    >
                        <Select.Option value="deposit">Lịch sử nạp tiền</Select.Option>
                        <Select.Option value="withdraw">Lịch sử rút tiền</Select.Option>
                        <Select.Option value="cashback">Lịch sử kích hoạt hoàn tiền tiết kiệm</Select.Option>
                    </Select>
                </div>
            </div>
            <hr />
            {TransactionHistory?.array.length > 0 ? (
                <div>
                    <Limit
                        limit={limit}
                        onLimit={(value) => {
                            setLimit(value);
                            setPage(1);
                        }}
                        type="trang"
                    />
                    {wallet === 'deposit' ? (
                        <div>
                            <Table bordered striped className="text-center table-tab motion">
                                <thead>
                                    <tr>
                                        <th>Thời gian</th>
                                        <th>Số tiền</th>
                                        <th>Ví</th>
                                        <th>Trạng thái</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {TransactionHistory?.array.map((item) => (
                                        <tr key={item.id}>
                                            <td>{dayjs(item.created_at).format('hh:mm DD/MM/YYYY')}</td>
                                            <td className="text-end">{currencyFormat(item.transferAmount)}</td>
                                            <td>Ví DHT</td>
                                            <td>
                                                <div className="d-flex justify-content-center align-items-center">
                                                    <p className="status success">Thành công</p>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </Table>
                            <div className="d-flex flex-column gap-3">
                                {TransactionHistory?.array.map((item) => (
                                    <Table key={item.id} className="table-mobile motion" bordered>
                                        <tbody>
                                            <tr>
                                                <th className="th-color">Thời gian</th>
                                                <td>{dayjs(item.created_at).format('hh:mm DD/MM/YYYY')}</td>
                                            </tr>
                                            <tr>
                                                <th className="th-color">Số tiền</th>
                                                <td>{currencyFormat(item.transferAmount)}</td>
                                            </tr>
                                            <tr>
                                                <th className="th-color">Ví</th>
                                                <td>Ví DHT</td>
                                            </tr>
                                            <tr>
                                                <th className="th-color">Trạng thái</th>
                                                <td>
                                                    <div>
                                                        <p className="status success">Thành công</p>
                                                    </div>
                                                </td>
                                            </tr>
                                        </tbody>
                                    </Table>
                                ))}
                            </div>
                        </div>
                    ) : wallet === 'withdraw' ? (
                        <div>
                            <Table bordered striped className="text-center align-middle table-tab motion">
                                <thead>
                                    <tr>
                                        <th>Thời gian</th>
                                        <th>Số tiền</th>
                                        <th>Phí</th>
                                        <th>Thực lãnh</th>
                                        <th>Ngân hàng nhận</th>
                                        <th>Trạng thái</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td colSpan={6} className="text-start">
                                            Tổng tiền đã rút:{' '}
                                            <b style={{ fontSize: '1.2rem' }}>
                                                {currencyFormat(TransactionHistory?.totalWithdraw)}
                                            </b>
                                        </td>
                                    </tr>
                                    {TransactionHistory?.array.map((item) => (
                                        <tr key={item.id}>
                                            <td>{dayjs(item.created_at).format('hh:mm DD/MM/YYYY')}</td>
                                            <td className="text-end">{currencyFormat(item.amount)}</td>
                                            <td>{item.feePercent}%</td>
                                            <td className="text-end">
                                                {currencyFormat(item.amount * (1 - item.feePercent / 100))}
                                            </td>
                                            <td>
                                                <div className="d-flex justify-content-center gap-2">
                                                    <img
                                                        src={JSON.parse(item.bank).bankRawData.logo}
                                                        style={{ height: '20px', width: 'auto' }}
                                                        alt=""
                                                    />
                                                    <div className="d-flex flex-column align-items-start">
                                                        <p>{JSON.parse(item.bank).bankRawData.name}</p>
                                                        <p>{JSON.parse(item.bank).bankAccount}</p>
                                                        <p>{JSON.parse(item.bank).bankHolder}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td>
                                                <div className="d-flex justify-content-center align-items-center">
                                                    <p className={`status ${item.status}`}>
                                                        {statusTransaction[item.status]}
                                                    </p>
                                                </div>
                                                {item.status === 'pending' && (
                                                    <div className="flex mt-2" onClick={() => handleCancel(item.id)}>
                                                        <div className="button-cancel">
                                                            <p>Huỷ lệnh</p>
                                                        </div>
                                                    </div>
                                                )}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </Table>
                            <div className="d-flex flex-column gap-3 motion">
                                <p className="table-mobile">
                                    Tổng tiền đã rút:{' '}
                                    <b style={{ fontSize: '1.2rem' }}>
                                        {currencyFormat(TransactionHistory?.totalWithdraw)}
                                    </b>
                                </p>
                                {TransactionHistory?.array.map((item) => (
                                    <Table key={item.id} bordered className="align-middle table-mobile motion">
                                        <tbody>
                                            <tr>
                                                <th className="th-color">Thời gian</th>
                                                <td>{dayjs(item.created_at).format('hh:mm DD/MM/YYYY')}</td>
                                            </tr>
                                            <tr>
                                                <th className="th-color">Số tiền</th>
                                                <td>{currencyFormat(item.amount)}</td>
                                            </tr>
                                            <tr>
                                                <th className="th-color">Phí</th>
                                                <td>{item.feePercent}%</td>
                                            </tr>
                                            <tr>
                                                <th className="th-color">Ngân hàng nhận</th>
                                                <td>
                                                    <div className="d-flex gap-2">
                                                        <img
                                                            src={JSON.parse(item.bank).bankRawData.logo}
                                                            style={{ height: '20px', width: 'auto' }}
                                                            alt=""
                                                        />
                                                        <div className="d-flex flex-column align-items-start">
                                                            <p>{JSON.parse(item.bank).bankRawData.name}</p>
                                                            <p>{JSON.parse(item.bank).bankAccount}</p>
                                                            <p>{JSON.parse(item.bank).bankHolder}</p>
                                                        </div>
                                                    </div>
                                                </td>
                                            </tr>
                                            <tr>
                                                <th className="th-color">Trạng thái</th>
                                                <td>
                                                    <div>
                                                        <p className={`status ${item.status}`}>
                                                            {statusTransaction[item.status]}
                                                        </p>
                                                    </div>
                                                </td>
                                            </tr>
                                        </tbody>
                                    </Table>
                                ))}
                            </div>
                        </div>
                    ) : (
                        <div>
                            <Table bordered striped className="text-center table-tab motion">
                                <thead>
                                    <tr>
                                        <th>Thời gian</th>
                                        <th>Số tiền</th>
                                        <th>Tỉ lệ hoàn</th>
                                        <th>Ví nhận</th>
                                        <th>Trạng thái</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {TransactionHistory?.array.map((item) => (
                                        <tr key={item.id}>
                                            <td>{dayjs(item.created_at).format('hh:mm DD/MM/YYYY')}</td>
                                            <td className="text-end">{currencyFormat(item.amount)}</td>
                                            <td>{item.configPercent}%</td>
                                            <td>Ví hoa hồng</td>
                                            <td>
                                                <div className="d-flex justify-content-center align-items-center">
                                                    <p className={`status ${item.status}`}>
                                                        {statusTransaction[item.status]}
                                                    </p>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </Table>
                            <div className="d-flex flex-column gap-3">
                                {TransactionHistory?.array.map((item) => (
                                    <Table key={item.id} bordered className="table-mobile motion">
                                        <tbody>
                                            <tr>
                                                <th className="th-color">Thời gian</th>
                                                <td>{dayjs(item.created_at).format('hh:mm DD/MM/YYYY')}</td>
                                            </tr>
                                            <tr>
                                                <th className="th-color">Số tiền</th>
                                                <td>{currencyFormat(item.amount)}</td>
                                            </tr>
                                            <tr>
                                                <th className="th-color">Tỉ lệ hoàn</th>
                                                <td>{item.configPercent}%</td>
                                            </tr>
                                            <tr>
                                                <th className="th-color">Ví nhận</th>
                                                <td>Ví hoa hồng</td>
                                            </tr>
                                            <tr>
                                                <th className="th-color">Trạng thái</th>
                                                <td>
                                                    <div>
                                                        <p className={`status ${item.status}`}>
                                                            {statusTransaction[item.status]}
                                                        </p>
                                                    </div>
                                                </td>
                                            </tr>
                                        </tbody>
                                    </Table>
                                ))}
                            </div>
                        </div>
                    )}
                    <Pagination
                        length={TransactionHistory?.total}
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
    );
};

export default TransactionHistory;
