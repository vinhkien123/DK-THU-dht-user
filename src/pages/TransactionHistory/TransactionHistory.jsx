import { useQuery } from '@tanstack/react-query';
import dayjs from 'dayjs';
import React, { useState } from 'react';
import { Table } from 'react-bootstrap';
import Limit from '~/components/Limit/Limit';
import Loading from '~/components/Loading/Loading';
import Pagination from '~/components/Pagination/Pagination';
import { statusTransaction } from '~/constants';
import { historyData } from '~/services/UserServices';
import { currencyFormat } from '~/utils/currencyFormat';

const TransactionHistory = () => {
    const [wallet, setWallet] = useState('deposit');
    const [limit, setLimit] = useState(5);
    const [page, setPage] = useState(1);
    // const [data, setData] = useState([]);

    const {
        data: TransactionHistory,
        isLoading,
        // isError,
    } = useQuery({
        queryKey: ['transactionHistory', wallet, limit, page],
        queryFn: () => historyData(wallet, limit, page),
        keepPreviousData: true,
        staleTime: 5 * 60 * 1000,
    });

    if (isLoading) {
        return <Loading />;
    }
    // console.log(TransactionHistory[0]?.bank);

    return (
        <div className="wallet-history-div">
            <div className="d-flex justify-content-between align-items-center">
                <h5>Lịch sử giao dịch</h5>
                <div>
                    <select
                        name=""
                        id=""
                        className="select-option"
                        value={wallet}
                        onChange={(e) => {
                            setWallet(e.target.value);
                            setPage(1);
                        }}
                    >
                        <option value="deposit">Lịch sử nạp tiền</option>
                        <option value="withdraw">Lịch sử rút tiền</option>
                        <option value="cashback">Lịch sử kích hoạt hoàn tiền tiết kiệm</option>
                    </select>
                </div>
            </div>
            <hr />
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
                    <Table bordered striped className="text-center">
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
                                    <td>{currencyFormat(item.transferAmount)}</td>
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
                ) : wallet === 'withdraw' ? (
                    <Table bordered striped className="text-center align-middle">
                        <thead>
                            <tr>
                                <th>Thời gian</th>
                                <th>Số tiền</th>
                                <th>Phí</th>
                                <th>Ngân hàng nhận</th>
                                <th>Trạng thái</th>
                            </tr>
                        </thead>
                        <tbody>
                            {TransactionHistory?.array.map((item) => (
                                <tr key={item.id}>
                                    <td>{dayjs(item.created_at).format('hh:mm DD/MM/YYYY')}</td>
                                    <td>{currencyFormat(item.amount)}</td>
                                    <td>{item.feePercent}%</td>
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
                                            <p className={`status ${item.status}`}>{statusTransaction[item.status]}</p>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </Table>
                ) : (
                    <Table bordered striped className="text-center">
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
                                    <td>{currencyFormat(item.amount)}</td>
                                    <td>{item.configPercent}%</td>
                                    <td>Ví hoa hồng</td>
                                    <td>
                                        <div className="d-flex justify-content-center align-items-center">
                                            <p className={`status ${item.status}`}>{statusTransaction[item.status]}</p>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </Table>
                )}
                <Pagination
                    length={TransactionHistory?.total}
                    limit={limit}
                    onCurrentPage={(value) => setPage(value)}
                    currentPage={page}
                />
            </div>
        </div>
    );
};

export default TransactionHistory;
