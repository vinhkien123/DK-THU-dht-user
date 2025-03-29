import React from 'react';
import { Link } from 'react-router-dom';
import images from '~/assets/images';

const AuthForm = ({ mode }) => {
    // const [isLogin, setIsLogin] = useState(mode === 'login');
    const isLogin = mode === 'login';

    return (
        <div className="login-div">
            <img src={images.dangnhap} alt="" />
            <div className="login-frame">
                <h5>{isLogin ? 'Đăng nhập' : 'Đăng ký'}</h5>
                {isLogin ? (
                    <div>
                        <input className="input-decor" type="text" placeholder="Tên đăng nhập hoặc email" />
                        <input className="input-decor" type="password" placeholder="Mật khẩu" />
                        <div className="pass-link">
                            <Link className="link-no-underline">Quên mật khẩu?</Link>
                        </div>
                        <div className="button-pay">
                            <p>Đăng nhập</p>
                        </div>
                        <p className="text-center mt-5">
                            Bạn chưa có tài khoản?
                            <Link to={'/dang-ky'} className="ms-2">
                                Đăng ký
                            </Link>
                        </p>
                    </div>
                ) : (
                    <div>
                        <input className="input-decor" type="text" placeholder="Nhập tên đăng nhập" />
                        <input className="input-decor" type="password" placeholder="Nhập mật khẩu" />
                        <input className="input-decor" type="email" placeholder="Nhập email" />
                        <input className="input-decor" type="text" placeholder="Nhập mã giới thiệu (Nếu có)" />
                        <div className="button-pay">
                            <p>Đăng ký tài khoản</p>
                        </div>
                        <p className="text-center mt-5">
                            Bạn đã có tài khoản?
                            <Link to={'/dang-nhap'} className="ms-2">
                                Đăng nhập
                            </Link>
                        </p>
                        <p className="text-center mt-5">
                            Khi Quý khách "Đăng ký" có nghĩa là đồng ý với{' '}
                            <Link>các chính sách của SAKIMART.vn.</Link>
                        </p>
                    </div>
                )}
                {/* <div className="button-pay">
                    <p>Đăng nhập</p>
                </div>
                <p className="text-center mt-5">
                    Bạn chưa có tài khoản?
                    <Link className="ms-2">Đăng ký</Link>
                </p> */}
            </div>
        </div>
    );
};

export default AuthForm;
