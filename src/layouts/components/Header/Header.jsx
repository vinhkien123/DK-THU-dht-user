import React, { useState } from 'react';
import logo from '../../../assets/images/logo.jpeg';
import Search from '../Search/Search';
import Navbar from '../Navbar/Navbar';
import { BsList } from 'react-icons/bs';
import { Link } from 'react-router-dom';
import { useGetAll } from '~/hooks/useGetAll';
import OffcanvasPanel from '../OffcanvasPanel/OffcanvasPanel';
import Loading from '~/components/Loading/Loading';

const Header = () => {
    const [show, setShow] = useState(false);
    const { data: categories, isLoading } = useGetAll();

    return (
        <div style={{ zIndex: 11 }}>
            <div style={{ backgroundColor: 'var(--primary)', width: '100%' }}>
                <div className="header grid wide">
                    <Link to={'/'}>
                        <img src={logo} alt="" />
                    </Link>
                    <Search />
                    <Navbar />
                </div>
            </div>
            <div className="header-small">
                <div style={{ backgroundColor: 'var(--primary)' }}>
                    <div className="grid wide">
                        <div className="header-small-above">
                            <BsList
                                size={30}
                                color="white"
                                className="icon-list"
                                onClick={() => setShow((pre) => !pre)}
                                style={{ cursor: 'pointer' }}
                            />
                            <div className="img-div">
                                <Link to={'/'}>
                                    <img src={logo} alt="" />
                                </Link>
                            </div>
                            <div className="nav">
                                <Navbar />
                            </div>
                        </div>
                    </div>
                </div>
                <div className="search-div grid wide">
                    <Search />
                </div>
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

export default Header;
