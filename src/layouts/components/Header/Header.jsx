import React, { memo, useState } from 'react';
import Search from '../Search/Search';
import Navbar from '../Navbar/Navbar';
import { BsList } from 'react-icons/bs';
import { Link } from 'react-router-dom';
import { useGetAll } from '~/hooks/useGetAll';
import OffcanvasPanel from '../OffcanvasPanel/OffcanvasPanel';
import Loading from '~/components/Loading/Loading';
import images from '~/assets/images';

const Header = () => {
    const [show, setShow] = useState(false);
    const { data: categories, isLoading } = useGetAll();    

    return (
        <div style={{ zIndex: 11 }}>
            <div style={{ backgroundColor: 'var(--primary)', width: '100%' }}>
                <div className="header grid wide">
                    <div className="header-logo">
                        <Link to={'/'}>
                            <img src={images.logo} alt="" />
                        </Link>
                    </div>
                    <div className="d-flex align-items-center gap-5" style={{ width: '100%' }}>
                        <div className="header-search">
                            <Search placeholder="Bạn cần tìm kiếm sản phẩm gì?" />
                        </div>
                        <div className="header-nav">
                            <Navbar />
                        </div>
                    </div>
                </div>
            </div>
            <div className="header-small">
                <div style={{ backgroundColor: 'var(--primary)' }}>
                    <div className="grid wide">
                        <div className="header-small-above">
                            <div className="img-div">
                                <Link to={'/'}>
                                    <img src={images.logo} alt="" />
                                </Link>
                            </div>
                            <div style={{ flex: 1, minWidth: 0 }}>
                                <Search placeholder="Bạn cần tìm gì?" />
                            </div>
                            <div className="d-flex align-items-center justify-content-end gap-3">
                                <div className="nav">
                                    <Navbar />
                                </div>
                                <BsList
                                    size={30}
                                    color="white"
                                    className="icon-list"
                                    onClick={() => setShow((pre) => !pre)}
                                    style={{ cursor: 'pointer' }}
                                />
                            </div>
                        </div>
                    </div>
                </div>
                {/* <div className="search-div grid wide">
                    <Search />
                </div> */}
                {isLoading ? (
                    <Loading />
                ) : (
                    categories && (
                        <OffcanvasPanel categories={categories} show={show} handleClose={() => setShow(false)} />
                    )
                )}
            </div>
        </div>
    );
};

export default memo(Header);
