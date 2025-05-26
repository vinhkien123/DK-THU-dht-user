// import './App.css'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { privateRoutes, publicRoutes } from './routes';
import MainLayout from './layouts/MainLayout/MainLayout';
import { Fragment, useEffect } from 'react';
import ScrollTop from './components/ScrollTop/ScrollTop';
import RobotChat from './components/RobotChat/RobotChat';
import ContactButton from './components/ContactButton/ContactButton';
import AccountLayout from './layouts/AccountLayout/AccountLayout';
import ScrollToTop from './components/ScrollToTop/ScrollTopTop';
import { useSelector } from 'react-redux';
import { ToastContainer } from 'react-toastify';
import { io } from 'socket.io-client';
import { API_CONFIG } from './configs/apiConfig';
import { showToast } from './utils/showToast';
import { useProfile } from './hooks/useProfile';
import 'dayjs/locale/vi';
import locale from 'antd/locale/vi_VN';
import dayjs from 'dayjs';
import { ConfigProvider } from 'antd';

dayjs.locale('vi');

function App() {
    const token = useSelector((state) => state.auth.token);
    const { refetch } = useProfile();

    useEffect(() => {
        if (token && token !== null) {
            const socket = io(API_CONFIG.SOCKET_URL, {
                transports: ['websocket', 'polling', 'flashsocket'],
            });
            socket.on('connect', () => {
                // console.log('AAA', socket.id);
            });
            socket.emit('register', token);

            socket.on('deposit', (data) => {
                showToast(data, 'success', 4000);
                refetch();
            });
        }
    }, [token, refetch]);

    return (
        <>
            <ConfigProvider
                locale={locale}
                theme={{
                    token: {
                        colorPrimary: '#78ac2d',
                    },
                    components: {
                        Input: {
                            borderRadius: 0,
                            padding: '5px 10px',
                            // controlHeight: 40,
                            controlHeight: 35,
                            paddingInline: 10, // Padding trái phải
                            borderColor: '#d9d9d9', // bình thường màu xám
                            hoverBorderColor: '#d9d9d9',
                        },
                        DatePicker: {
                            borderRadius: 0,
                            padding: '5px 10px',
                            controlHeight: 35,
                            paddingInline: 10,
                            borderColor: '#d9d9d9', // bình thường màu xám
                            hoverBorderColor: '#d9d9d9', // Bỏ border khi hover
                            // width: 1000,
                        },
                        Select: {
                            borderRadius: 0,
                            padding: '5px 10px',
                            controlHeight: 35,
                            paddingInline: 10,
                            borderColor: '#d9d9d9', // bình thường màu xám
                            hoverBorderColor: '#d9d9d9', // Bỏ border khi hover
                        },
                    },
                }}
            >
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
                                        (route.path === '/sign-in' ||
                                            route.path === '/sign-up' ||
                                            route.path === '/reset-password') &&
                                        token !== null ? (
                                            <Navigate to="/account" replace />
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
                                        token && token !== null ? (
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
            </ConfigProvider>
        </>
    );
}

export default App;
