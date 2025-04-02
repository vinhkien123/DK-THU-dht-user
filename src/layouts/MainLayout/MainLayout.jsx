import React, { useCallback, useEffect, useState } from 'react';
import Header from '../components/Header/Header';
import Footer from '../components/Footer/Footer';
import HeaderMini from '../components/HeaderMini/HeaderMini';
import Subcategory from '~/components/Subcategory/Subcategory';
import CategoryTree from '~/components/CategoryTree/CategoryTree';
import { useLocation } from 'react-router-dom';
import Signboard from '~/layouts/components/Signboard/Signboard';

const MainLayout = ({ children }) => {
    const [show, setShow] = useState(false);
    // const [showCate, setShowCate] = useState(false);
    const [isVisible, setIsVisible] = useState(false);
    const location = useLocation();

    const handleShow = useCallback(() => {
        setShow(true);
    }, []);

    const handleClose = useCallback(() => {
        setShow(false);
    }, []);

    useEffect(() => {
        const toggleVisibility = () => {
            if (window.scrollY > 300) setIsVisible(true);
            if (window.scrollY === 0) setIsVisible(false);
        };

        window.addEventListener('scroll', toggleVisibility);
        return () => window.removeEventListener('scroll', toggleVisibility);
    }, []);

    return (
        <div className="d-flex min-vh-100 flex-column" style={{ position: 'relative' }}>
            <div>
                <Header />
                <div className="grid wide" style={{ position: 'relative' }}>
                    <div className="grid wide header-mini-div">
                        <HeaderMini
                            onMouseEnter={location.pathname !== '/' && handleShow}
                            onMouseLeave={location.pathname !== '/' && handleClose}
                        />
                    </div>
                    <div className="grid wide">
                        {show && (
                            <div
                                style={{
                                    position: 'absolute',
                                    // top: '100%',
                                    left: 0,
                                    width: '100%',
                                    zIndex: 1000,
                                }}
                            >
                                <CategoryTree onMouseEnter={() => setShow(true)} onMouseLeave={() => setShow(false)} />
                            </div>
                        )}
                    </div>
                </div>
            </div>
            <div className={`header-transform ${isVisible ? 'show' : 'hidden'}`}>
                <Header />
                <div className="grid wide" style={{ position: 'relative' }}>
                    <div className="grid wide header-mini-div">
                        <HeaderMini onMouseEnter={handleShow} onMouseLeave={handleClose} />
                    </div>
                    <div className="grid wide">
                        {show && (
                            <div
                                style={{
                                    position: 'absolute',
                                    top: '100%',
                                    left: 0,
                                    width: '100%',
                                    zIndex: 100,
                                }}
                            >
                                <CategoryTree onMouseEnter={() => setShow(true)} onMouseLeave={() => setShow(false)} />
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <div className="grid wide">
                <main style={{ flex: 1 }}>{children}</main>
            </div>

            <Signboard />
            <Footer />
        </div>
    );
};

export default MainLayout;
