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

function App() {
    const user = useSelector((state) => state.auth.user);

    return (
        <>
            <Router>
                <ScrollToTop />

                <div>
                    <Routes>
                        {publicRoutes.map((route, index) => (
                            <Route
                                key={index}
                                path={route.path}
                                element={
                                    // route.path !== '/sign-in' && user === null ? (
                                    route.layout === null ? (
                                        <Fragment>
                                            <route.component />
                                        </Fragment>
                                    ) : (
                                        <MainLayout>
                                            <route.component />
                                        </MainLayout>
                                    )
                                    // ) : (
                                    //     <Navigate to="/account" replace />
                                    // )
                                }
                            />
                        ))}
                        {privateRoutes.map((route, index) => (
                            <Route
                                key={index}
                                path={route.path}
                                element={
                                    user !== null ? (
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
