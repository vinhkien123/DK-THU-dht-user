import { useQuery } from '@tanstack/react-query';
import { Tree } from 'antd';
import React, { Suspense, useEffect, useRef, useState } from 'react';
import { FaCircleChevronDown } from 'react-icons/fa6';
import Loading from '~/components/Loading/Loading';
import { useProfile } from '~/hooks/useProfile';
import { downline } from '~/services/UserServices';
import { CiCircleChevDown } from 'react-icons/ci';

const SystemPage = () => {
    const { data: profile } = useProfile();
    const [treeData, setTreeData] = useState([]);
    const [listKey, setListKey] = useState([]);
    const divRef = useRef();
    const [width, setWidth] = useState(0);

    const { data, isLoading } = useQuery({
        queryKey: ['downline', profile],
        queryFn: () => downline(),
        // suspense: true,
        // keepPreviousData: false,
    });

    // useEffect(() => {
    //     if (!divRef.current) return;

    //     const width = divRef.current.getBoundingClientRect().width;
    //     setWidth(width);
    // }, [divRef.current]);

    useEffect(() => {
        const handleResize = () => {
            if (divRef.current) {
                const elementWidth = divRef.current.getBoundingClientRect().width;
                setWidth(elementWidth);
                console.log(elementWidth);
            }
        };

        handleResize();

        const timeoutId = setTimeout(handleResize, 2000);
        window.addEventListener('resize', handleResize);

        return () => {
            clearTimeout(timeoutId);
            window.removeEventListener('resize', handleResize);
        };
        // window.addEventListener('resize', handleResize);
        // return () => window.removeEventListener('resize', handleResize);
    }, []);

    // useEffect(() => {
    //     if (!divRef.current) return;

    //     const observer = new ResizeObserver((entries) => {
    //         const width = entries[0].contentRect.width;
    //         setWidth(width);
    //     });

    //     observer.observe(divRef.current);

    //     return () => observer.disconnect();
    // }, []);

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

    // const onSelect = (selectedKeys, info) => {
    //     console.log('selected', selectedKeys, info);
    // };

    if (isLoading) {
        return <Loading />;
    }

    return (
        <div ref={divRef} className="system-div">
            <h5>Hệ thống</h5>
            <hr />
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
            {/* {width !== 0 && (
            )} */}
        </div>
        // <Suspense fallback={<Loading />}>
        // </Suspense>
    );
};

export default SystemPage;
