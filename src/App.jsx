// import './App.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { routes } from './routes';
import MainLayout from './layouts/MainLayout/MainLayout';
import { Fragment } from 'react';
import ScrollTop from './components/ScrollTop/ScrollTop';
import RobotChat from './components/RobotChat/RobotChat';
import ContactButton from './components/ContactButton/ContactButton';
import AccountLayout from './layouts/AccountLayout/AccountLayout';
import ScrollToTop from './components/ScrollToTop/ScrollTopTop';

function App() {
    return (
        <>
            <Router>
                <ScrollToTop />

                <div>
                    <Routes>
                        {routes.map((route, index) => (
                            <Route
                                key={index}
                                path={route.path}
                                element={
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
