// import './App.css'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { privateRoutes, publicRoutes } from './routes';
import MainLayout from './layouts/MainLayout/MainLayout';
import { Fragment } from 'react';
import ScrollTop from './components/ScrollTop/ScrollTop';
import RobotChat from './components/RobotChat/RobotChat';
import ContactButton from './components/ContactButton/ContactButton';
import AccountLayout from './layouts/AccountLayout/AccountLayout';
import ScrollToTop from './components/ScrollToTop/ScrollTopTop';
import { useSelector } from 'react-redux';
import { ToastContainer } from 'react-toastify';

function App() {
    // const user = useSelector((state) => state.auth.user);
    // const data = localStorage.getItem('persist:root');
    // console.log(JSON.parse(JSON.parse(data).auth).user.token);
    // const token = localStorage.getItem('token');
    // console.log(JSON.parse('persist:root'));

    const token = useSelector((state) => state.auth.token);    

    return (
        <>
            <Router>
                <ScrollToTop />
                <div>
                    <ToastContainer style={{ zIndex: 1000 }} />
                    <Routes>
                        {publicRoutes.map((route, index) => (
                            <Route
                                key={index}
                                path={route.path}
                                element={
                                    (route.path === '/sign-in' || route.path === '/sign-up') && token !== null ? (
                                        <Navigate to="/" replace />
                                    ) : route.layout === null ? (
                                        <Fragment>
                                            <route.component />
                                        </Fragment>
                                    ) : (
                                        <MainLayout>
                                            <route.component />
                                        </MainLayout>
                                    )
                                }
                            />
                        ))}
                        {privateRoutes.map((route, index) => (
                            <Route
                                key={index}
                                path={route.path}
                                element={
                                    token !== null ? (
                                        route.layout === null ? (
                                            <Fragment>
                                                <route.component />
                                            </Fragment>
                                        ) : (
                                            <MainLayout>
                                                {route.account ? (
                                                    <AccountLayout>
                                                        <route.component />
                                                    </AccountLayout>
                                                ) : (
                                                    <route.component />
                                                )}
                                            </MainLayout>
                                        )
                                    ) : (
                                        <Navigate to="/sign-in" replace />
                                    )
                                }
                            />
                        ))}
                    </Routes>
                    <ScrollTop />
                    <RobotChat />
                    <ContactButton />
                </div>
            </Router>
        </>
    );
}

export default App;
