import React from 'react';
import logo from '../../../assets/images/logo.jpeg';
import Search from '../Search/Search';
import Navbar from '../Navbar/Navbar';
import { Container } from 'react-bootstrap';
import HeaderMini from '../HeaderMini/HeaderMini';
import { BsList } from 'react-icons/bs';
import { Link } from 'react-router-dom';

const Header = () => {
    return (
        <div style={{ position: 'sticky', top: 0, zIndex: 11 }}>
            <div style={{ backgroundColor: 'var(--primary)', width: '100%', }}>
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
                            <BsList size={30} color="white" className="icon-list" />
                            <Link to={'/'}>
                                <img src={logo} alt="" />
                            </Link>
                            <Navbar />
                        </div>
                    </div>
                </div>
                <div className="search-div grid wide">
                    <Search />
                </div>
            </div>
        </div>
    );
};

export default Header;
