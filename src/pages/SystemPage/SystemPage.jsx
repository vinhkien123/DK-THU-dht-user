import { useQuery } from '@tanstack/react-query';
import { Tree } from 'antd';
import React, { useEffect, useState } from 'react';
import { FaCircleChevronDown } from 'react-icons/fa6';
import Loading from '~/components/Loading/Loading';
import { useProfile } from '~/hooks/useProfile';
import { downline } from '~/services/UserServices';

const SystemPage = () => {
    const { data: profile } = useProfile();
    const [treeData, setTreeData] = useState([]);
    const [listKey, setListKey] = useState([]);

    const { data, isLoading } = useQuery({
        queryKey: ['downline', profile],
        queryFn: () => downline(),
    });

    useEffect(() => {
        if (data) {
            const convertToTree = (data) => {
                setListKey((pre) => [...pre, data.id]);
                return {
                    title: (
                        <div style={{ whiteSpace: 'nowrap' }}>
                            <b>{data.full_name}</b>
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
                            <b style={{ color: 'var(--primary)' }}>{data.full_name}</b>
                            <p>{data.email}</p>
                        </div>
                    ),
                    key: data.id,
                    children: data.children?.map((item) => convertToTree(item)),
                },
            ]);
        }
    }, [data]);
    console.log(listKey);

    // const onSelect = (selectedKeys, info) => {
    //     console.log('selected', selectedKeys, info);
    // };

    if (isLoading) {
        return <Loading />;
    }

    return (
        <div className="system-div">
            <h5>Hệ thống</h5>
            <hr />
            <div className="system-scroll">
                {treeData.length > 0 && (
                    <Tree
                        showLine
                        // switcherIcon={({ isLeaf, expanded }) => <FaCircleChevronDown color="#696" size={17} />}
                        switcherIcon={
                            <div style={{ fontSize: '17px', color: '#696', display: 'flex', alignItems: 'center' }}>
                                <FaCircleChevronDown />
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
