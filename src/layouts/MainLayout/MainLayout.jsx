import React, { useEffect, useState } from 'react';
import Header from '../components/Header/Header';
import Footer from '../components/Footer/Footer';
import Category from '~/components/Category/Category';
import HeaderMini from '../components/HeaderMini/HeaderMini';

const MainLayout = ({ children }) => {
    const [show, setShow] = useState(false);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const toggleVisibility = () => {
            setIsVisible(window.scrollY > 200);
        };

        window.addEventListener('scroll', toggleVisibility);
        return () => window.removeEventListener('scroll', toggleVisibility);
    }, []);

    return (
        <div className="d-flex min-vh-100 flex-column" style={{ position: 'relative' }}>
            {isVisible && (
                <div>
                    <Header />
                    <div className="grid wide" style={{ position: 'relative' }}>
                        <div className="grid wide header-mini-div">
                            <HeaderMini onMouseEnter={() => setShow(true)} onMouseLeave={() => setShow(false)} />
                        </div>
                        <div className="grid wide">
                            {show && (
                                <div
                                    style={{
                                        position: 'absolute',
                                        top: '100%',
                                        left: 0,
                                        width: 'fit-content',
                                        zIndex: 100,
                                    }}
                                >
                                    <Category onMouseEnter={() => setShow(true)} onMouseLeave={() => setShow(false)} />
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}

            <div className="grid wide">
                <main style={{ flex: 1 }}>{children}</main>
            </div>

            <Footer />
        </div>
    );
};

export default MainLayout;
