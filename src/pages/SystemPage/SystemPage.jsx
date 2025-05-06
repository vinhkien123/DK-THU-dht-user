import { useQuery } from '@tanstack/react-query';
import { Tree } from 'antd';
import React, { useCallback, useEffect, useState } from 'react';
import Loading from '~/components/Loading/Loading';
import { useProfile } from '~/hooks/useProfile';
import { downline } from '~/services/UserServices';
import { CiCircleChevDown } from 'react-icons/ci';
import TableDirect from '~/layouts/components/TableDirect/TableDirect';

const SystemPage = () => {
    const { data: profile } = useProfile();
    const [treeData, setTreeData] = useState([]);
    const [listKey, setListKey] = useState([]);
    const [width, setWidth] = useState(0);

    const { data, isLoading } = useQuery({
        queryKey: ['downline', profile],
        queryFn: () => downline(),
        // suspense: true,
        // keepPreviousData: false,
    });

    const divRef = useCallback((node) => {
        if (node) {
            const width = node.getBoundingClientRect().width;
            setWidth(width);
        }
    }, []);

    useEffect(() => {
        if (data) {
            const convertToTree = (data) => {
                setListKey((pre) => [...pre, data.id]);
                return {
                    title: (
                        <div style={{ whiteSpace: 'nowrap' }}>
                            <span
                                style={{
                                    background: 'var(--primary)',
                                    // width: '50px',
                                    // height: '10px',
                                    padding: '0 5px',
                                    color: 'white',
                                    borderRadius: '3px',
                                }}
                            >
                                F{data.generation - 1}
                            </span>
                            <b style={{ marginLeft: '15px' }}>{data.full_name}</b>
                            <span style={{ marginLeft: '10px' }}>{data.email}</span>
                        </div>
                    ),
                    key: data.id,
                    children: data.children?.map(convertToTree),
                };
            };
            setTreeData([
                {
                    title: (
                        <div className="d-flex gap-2 align-items-center">
                            <b>{data.full_name}</b>
                            <p>{data.email}</p>
                        </div>
                    ),
                    key: data.id,
                    children: data.children?.map((item) => convertToTree(item)),
                },
            ]);
        }
    }, [data]);

    if (isLoading) {
        return <Loading />;
    }

    return (
        <div ref={divRef} className="system-div motion">
            <h5>Hệ thống</h5>
            <hr />
            <TableDirect profile={profile} numberSys={listKey.length} />
            <hr className="my-4" />
            <div className="system-scroll" style={{ width: `${width !== 0 ? width : 0}px` }}>
                {treeData.length > 0 && (
                    <Tree
                        showLine
                        // switcherIcon={({ isLeaf, expanded }) => <FaCircleChevronDown color="#696" size={17} />}
                        switcherIcon={
                            <div
                                style={{
                                    fontSize: '20px',
                                    // color: 'rgb(224, 224, 224)',
                                    display: 'flex',
                                    alignItems: 'center',
                                }}
                            >
                                <CiCircleChevDown color="gray" />
                            </div>
                        }
                        defaultExpandedKeys={[data.id, ...listKey]}
                        treeData={treeData}
                        scrollWidth={true}
                    />
                )}
            </div>
        </div>
    );
};

export default SystemPage;
