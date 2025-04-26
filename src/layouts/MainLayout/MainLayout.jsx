import React, { useCallback, useEffect, useState } from 'react';
import Header from '../components/Header/Header';
import Footer from '../components/Footer/Footer';
import HeaderMini from '../components/HeaderMini/HeaderMini';
import CategoryTree from '~/components/CategoryTree/CategoryTree';
import { useLocation } from 'react-router-dom';
import Signboard from '~/layouts/components/Signboard/Signboard';
import { FilterItemProvider } from '~/contexts/FilterItemContext';

const MainLayout = ({ children }) => {
    const [show, setShow] = useState(false);
    const [isVisible, setIsVisible] = useState(false);
    const [isVisible2, setIsVisible2] = useState(false);
    const location = useLocation();

    const handleShow = useCallback(() => {
        setShow(true);
    }, []);

    const handleClose = useCallback(() => {
        setShow(false);
    }, []);

    useEffect(() => {
        setShow(false);
    }, [location.pathname]);

    useEffect(() => {
        const toggleVisibility = () => {
            if (window.scrollY > 250) setIsVisible(true);
            if (window.scrollY > 270) setIsVisible2(true);
            if (window.scrollY === 0) setIsVisible(false);
            if (window.scrollY === 0) setIsVisible2(false);
        };

        window.addEventListener('scroll', toggleVisibility);
        return () => window.removeEventListener('scroll', toggleVisibility);
    }, []);

    return (
        <FilterItemProvider>
            <div className="d-flex min-vh-100 flex-column" style={{ position: 'relative' }}>
                <div>
                    <Header />
                    <div className="grid wide" style={{ position: 'relative' }}>
                        <div className="grid wide header-mini-div">
                            <HeaderMini onMouseEnter={handleShow} onMouseLeave={handleClose} />
                        </div>
                        {(location.pathname !== '/' || isVisible) && (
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
                                        <CategoryTree
                                            onMouseEnter={() => setShow(true)}
                                            onMouseLeave={() => setShow(false)}
                                        />
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                </div>
                <div className={`header-transform ${isVisible2 ? 'show' : 'hidden'}`}>
                    <Header />
                    <div className="grid wide" style={{ position: 'relative' }}>
                        <div className="grid wide header-mini-div">
                            <HeaderMini onMouseEnter={handleShow} onMouseLeave={handleClose} />
                        </div>
                        {(location.pathname !== '/' || isVisible) && (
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
                                        <CategoryTree
                                            onMouseEnter={() => setShow(true)}
                                            onMouseLeave={() => setShow(false)}
                                        />
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                </div>
                <div className="grid wide">
                    <main style={{ flex: 1 }}>{children}</main>
                </div>
                <Signboard />
                <Footer />
            </div>
        </FilterItemProvider>
    );
};

export default MainLayout;
