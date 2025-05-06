import { useQuery } from '@tanstack/react-query';
import dayjs from 'dayjs';
import React from 'react';
import { Table } from 'react-bootstrap';
import Loading from '~/components/Loading/Loading';
import { directF1 } from '~/services/UserServices';

const TableDirect = ({ profile, numberSys }) => {
    const { data, isLoading } = useQuery({
        queryKey: ['directf1', profile],
        queryFn: () => directF1(),
    });

    if (isLoading) {
        return <Loading />;
    }

    return (
        <div>
            {data?.length > 0 && (
                <>
                    <Table bordered striped className="text-center align-middle table-tab motion">
                        <thead>
                            <tr>
                                <th>STT</th>
                                <th>Tên</th>
                                <th>Email</th>
                                <th>Số điện thoại</th>
                                <th>Ngày tạo</th>
                            </tr>
                        </thead>
                        <tbody>
                            {data?.map((item, index) => (
                                <tr key={item.id}>
                                    <td>{index + 1}</td>
                                    <td className="text-start">{item.full_name}</td>
                                    <td className="text-start">{item.email}</td>
                                    <td>{item.phone}</td>
                                    <td>{dayjs(item.created_at).format('hh:mm DD/MM/YYYY')}</td>
                                </tr>
                            ))}
                        </tbody>
                    </Table>
                    <div className="d-flex flex-column gap-3">
                        {data?.map((item, index) => (
                            <Table key={item.id} bordered className="table-mobile motion">
                                <tbody>
                                    <tr>
                                        <th className="th-color">STT</th>
                                        <td>{index + 1}</td>
                                    </tr>
                                    <tr>
                                        <th className="th-color">Tên</th>
                                        <td>{item.full_name}</td>
                                    </tr>
                                    <tr>
                                        <th className="th-color">Email</th>
                                        <td>{item.email}</td>
                                    </tr>
                                    <tr>
                                        <th className="th-color">Số điện thoại</th>
                                        <td>{item.phone}</td>
                                    </tr>
                                    <tr>
                                        <th className="th-color">Ngày tạo</th>
                                        <td>{dayjs(item.created_at).format('hh:mm DD/MM/YYYY')}</td>
                                    </tr>
                                </tbody>
                            </Table>
                        ))}
                    </div>
                </>
            )}
            <div>
                <b>Tổng số thành viên trực tiếp: {data?.length}</b>
                <br />
                <b>Tổng số thành viên hệ thống: {numberSys}</b>
            </div>
        </div>
    );
};

export default TableDirect;
