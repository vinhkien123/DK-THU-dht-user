import React, { useCallback, useEffect, useState } from 'react';
import Header from '../components/Header/Header';
import Footer from '../components/Footer/Footer';
import HeaderMini from '../components/HeaderMini/HeaderMini';
import CategoryTree from '~/components/CategoryTree/CategoryTree';
import { useLocation } from 'react-router-dom';
import Signboard from '~/layouts/components/Signboard/Signboard';
import { FilterItemProvider } from '~/contexts/FilterItemContext';
import BottomNavbar from '../components/BottomNavbar/BottomNavbar';
import SubscribeForm from '~/components/SubscribeForm/SubscribeForm';

const MainLayout = ({ children }) => {
    const [show1, setShow1] = useState(false);
    const [show2, setShow2] = useState(false);
    const [isVisible, setIsVisible] = useState(false);
    const [isVisible2, setIsVisible2] = useState(false);
    const location = useLocation();

    const handleShow1 = useCallback(() => {
        setShow1(true);
    }, []);

    const handleClose1 = useCallback(() => {
        setShow1(false);
    }, []);

    const handleShow2 = useCallback(() => {
        setShow2(true);
    }, []);

    const handleClose2 = useCallback(() => {
        setShow2(false);
    }, []);

    // useEffect(() => {
    //     setShow(false);
    // }, [location.pathname]);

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
                            <HeaderMini onMouseEnter={handleShow1} onMouseLeave={handleClose1} />
                        </div>
                        {(location.pathname !== '/' || isVisible) && (
                            <div className="grid wide">
                                <div className={`cate-hover ${show1 ? '' : 'hidden-cate-hover'}`}>
                                    <CategoryTree
                                        onClose={() => setShow1(false)}
                                        onMouseEnter={() => setShow1(true)}
                                        onMouseLeave={() => setShow1(false)}
                                    />
                                </div>
                            </div>
                        )}
                    </div>
                </div>
                <div className={`header-transform ${isVisible2 ? 'show' : 'hidden'}`}>
                    <Header />
                    <div className="grid wide" style={{ position: 'relative' }}>
                        <div className="grid wide header-mini-div">
                            <HeaderMini onMouseEnter={handleShow2} onMouseLeave={handleClose2} />
                        </div>
                        {(location.pathname !== '/' || isVisible) && (
                            <div className="grid wide">
                                <div className={`cate-hover ${show2 ? '' : 'hidden-cate-hover'}`}>
                                    <CategoryTree
                                        onClose={() => setShow2(false)}
                                        onMouseEnter={() => setShow2(true)}
                                        onMouseLeave={() => setShow2(false)}
                                    />
                                </div>
                            </div>
                        )}
                    </div>
                </div>
                <div className="grid wide">
                    <main style={{ flex: 1 }}>{children}</main>
                </div>
                <SubscribeForm />
                <Signboard />
                <Footer />
                <div className="display-navbar">
                    <BottomNavbar />
                </div>
            </div>
        </FilterItemProvider>
    );
};

export default MainLayout;
