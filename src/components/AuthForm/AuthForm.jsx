import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import images from '~/assets/images';
import InputPassword from '~/components/InputPassword/InputPassword';
import { login, register } from '~/services/AuthServices';
import { showToast } from '~/utils/showToast';

const AuthForm = ({ mode }) => {
    // const [isLogin, setIsLogin] = useState(mode === 'login');
    const isLogin = mode === 'login';
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [check, setCheck] = useState(false);
    const [searchParams] = useSearchParams();
    const refCode = searchParams.get('refCode');
    const [userRegister, setUserRegister] = useState({
        name: '',
        phone: '',
        email: '',
        password: '',
        ref: refCode || '',
        confirmPassword: '',
    });
    const [userLogin, setUserLogin] = useState({
        account: '',
        password: '',
    });
    // console.log(searchParams.get('refcode'));

    const handleChangeRegister = (e) => {
        const { name, value } = e.target;
        setUserRegister((pre) => ({
            ...pre,
            [name]: name === 'name' ? (value.length > 50 ? value.slice(0, 50) : value) : value,
        }));
    };

    const handleChangeLogin = (e) => {
        const { name, value } = e.target;
        setUserLogin((pre) => ({
            ...pre,
            [name]: value,
        }));
    };

    const handleRegister = async (e) => {
        e.preventDefault();
        const { ref, confirmPassword, ...newData } = userRegister;
        // console.log(newData);

        if (confirmPassword !== userRegister.password) {
            showToast('Mật khẩu không khớp', 'error');
        } else {
            check
                ? await register(ref === '' ? newData : { ref, ...newData }, navigate)
                : showToast('Vui lòng đọc và chấp nhận Chính sách & điều khoản sử dụng', 'error');
        }
    };

    const handleLogin = async (e) => {
        e.preventDefault();
        await login(userLogin, dispatch, navigate);
    };

    return (
        <div>
            <div className="login-div motion">
                <img src={images.dangnhap} alt="" />
                <div className="login-frame">
                    <p className="text-center title">{isLogin ? 'Đăng nhập' : 'Đăng ký'}</p>
                    <div className="bar-design">
                        <div className="bar-mini"></div>
                    </div>
                    {isLogin ? (
                        <form onSubmit={handleLogin} className="input-div">
                            <input
                                className="input-login-decor"
                                name="account"
                                type="text"
                                value={userLogin.account}
                                placeholder="Tài khoản"
                                onChange={handleChangeLogin}
                            />
                            <InputPassword
                                className="input-login-decor"
                                // type="password"
                                value={userLogin.password}
                                name="password"
                                placeholder="Mật khẩu"
                                onChange={handleChangeLogin}
                            />
                            <div>
                                <div className="pass-link">
                                    <Link className="link-no-underline">Quên mật khẩu?</Link>
                                </div>
                                <button type="submit" className="button-login">
                                    <b>Đăng nhập</b>
                                </button>
                            </div>
                            <p className="text-center mt-2">
                                Bạn chưa có tài khoản?
                                <Link to={'/sign-up'} className="ms-2 link-login">
                                    Đăng ký
                                </Link>
                            </p>
                        </form>
                    ) : (
                        <form className="input-div" onSubmit={handleRegister}>
                            <input
                                className="input-login-decor"
                                value={userRegister.name}
                                name="name"
                                type="text"
                                placeholder="Nhập họ và tên"
                                onChange={handleChangeRegister}
                            />
                            <input
                                className="input-login-decor"
                                value={userRegister.phone}
                                name="phone"
                                type="text"
                                placeholder="Nhập số điện thoại"
                                onChange={handleChangeRegister}
                            />
                            <input
                                className="input-login-decor"
                                name="email"
                                value={userRegister.email}
                                type="email"
                                placeholder="Nhập email"
                                onChange={handleChangeRegister}
                            />
                            <input
                                className="input-login-decor"
                                name="ref"
                                value={refCode ?? userRegister.ref}
                                type="text"
                                placeholder="Nhập mã giới thiệu (Nếu có)"
                                onChange={handleChangeRegister}
                                disabled={refCode}
                            />
                            <InputPassword
                                className="input-login-decor"
                                value={userRegister.password}
                                name="password"
                                type="password"
                                placeholder="Nhập mật khẩu"
                                onChange={handleChangeRegister}
                            />
                            <InputPassword
                                className="input-login-decor"
                                name="confirmPassword"
                                value={userRegister.confirmPassword}
                                type="password"
                                placeholder="Nhập lại mật khẩu"
                                onChange={handleChangeRegister}
                            />
                            <div>
                                <div className="d-flex align-items-center gap-2 mb-2">
                                    <input
                                        type="checkbox"
                                        id="check"
                                        value={check}
                                        onChange={() => setCheck((pre) => !pre)}
                                    />
                                    <label htmlFor="check">
                                        Tôi đã đọc và đồng ý với{' '}
                                        <Link className="link-login">Chính sách & điều khoản sử dụng</Link>
                                    </label>
                                </div>
                                <button type="submit" className="button-login">
                                    <b>Đăng ký tài khoản</b>
                                </button>
                            </div>
                            <p className="text-center mt-2">
                                Bạn đã có tài khoản?
                                <Link to={'/sign-in'} className="ms-2 link-login">
                                    Đăng nhập
                                </Link>
                            </p>
                        </form>
                    )}
                </div>
            </div>
        </div>
    );
};

export default AuthForm;
