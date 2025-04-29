import { useQuery } from '@tanstack/react-query';
import dayjs from 'dayjs';
import React, { useState } from 'react';
import { Table } from 'react-bootstrap';
import images from '~/assets/images';
import Limit from '~/components/Limit/Limit';
import Loading from '~/components/Loading/Loading';
import Pagination from '~/components/Pagination/Pagination';
import { typeBalance } from '~/constants';
import { balanceChangeHistory } from '~/services/UserServices';
import { currencyFormat } from '~/utils/currencyFormat';

const WalletHistory = () => {
    const [wallet, setWallet] = useState('wallet_dht');
    const [limit, setLimit] = useState(20);
    const [page, setPage] = useState(1);
    // const [data, setData] = useState([]);

    const {
        data: WalletHistory,
        isLoading,
        // isError,
    } = useQuery({
        queryKey: ['walletHistory', wallet, limit, page],
        queryFn: () => balanceChangeHistory(wallet, limit, page),
        keepPreviousData: true,
        staleTime: 5 * 60 * 1000,
        suspense: true,
    });

    if (isLoading) {
        return <Loading />;
    }

    return (
        <div className="wallet-history-div motion">
            <div className="d-flex justify-content-between align-items-center">
                <h5>Lịch sử số dư</h5>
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
                        <option value="wallet_dht">Ví DHT</option>
                        <option value="wallet_saving">Ví tiết kiệm</option>
                        <option value="wallet_consuming">Ví tiêu dùng</option>
                        <option value="wallet_commission">Ví hoa hồng</option>
                        <option value="wallet_shopping">Ví mua hàng</option>
                        <option value="pendingCommission">Hoa hồng chưa nhận</option>
                        <option value="revenue">Doanh số hệ thống</option>
                    </select>
                </div>
            </div>
            <hr />
            {WalletHistory?.array.length > 0 ? (
                <div className="motion">
                    <Limit
                        limit={limit}
                        onLimit={(value) => {
                            setLimit(value);
                            setPage(1);
                        }}
                        type="trang"
                    />
                    <Table bordered striped className="text-center table-tab motion">
                        <thead>
                            <tr>
                                <th>Thời gian</th>
                                <th>Số tiền</th>
                                <th>Loại</th>
                                <th className="text-start">Nội dung</th>
                                <th>Số dư cuối</th>
                            </tr>
                        </thead>
                        <tbody>
                            {WalletHistory?.array.map((item) => (
                                <tr key={item.id}>
                                    <td>{dayjs(item.created_at).format('hh:mm DD/MM/YYYY')}</td>
                                    <td>{currencyFormat(item.amount)}</td>
                                    <td>{typeBalance[item.action]}</td>
                                    <td className="text-start">{item.note}</td>
                                    <td>{currencyFormat(item.log.amountAfter)}</td>
                                </tr>
                            ))}
                        </tbody>
                    </Table>
                    <div className="d-flex flex-column gap-3 motion">
                        {WalletHistory?.array.map((item) => (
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
                                        <th className="th-color">Loại</th>
                                        <td>{typeBalance[item.action]}</td>
                                    </tr>
                                    <tr>
                                        <th className="th-color">Nội dung</th>
                                        <td>{item.note}</td>
                                    </tr>
                                    <tr>
                                        <th className="th-color">Số dư cuối</th>
                                        <td>{currencyFormat(item.log.amountAfter)}</td>
                                    </tr>
                                </tbody>
                            </Table>
                        ))}
                    </div>
                    <Pagination
                        length={WalletHistory?.total}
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

export default WalletHistory;
