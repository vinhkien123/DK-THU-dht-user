import { Button, Checkbox, Form, Input } from 'antd';
import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import images from '~/assets/images';
import { login, register, requestResetPassword, updatePassword } from '~/services/AuthServices';
// import { showToast } from '~/utils/showToast';

const AuthForm = ({ mode }) => {
    // const isLogin = mode === 'login';
    const [form] = Form.useForm();
    const [form2] = Form.useForm();
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const refCode = searchParams.get('refCode');
    const [forget, setForget] = useState(false);
    const token = searchParams.get('token');

    useEffect(() => {
        if (refCode) {
            form.setFieldsValue({ ref: refCode });
        }
    }, [refCode, form]);

    const handleRegister = async (e) => {
        try {
            const valid = await form.validateFields();
            e.preventDefault();
            const { ref, confirmPassword, ...newData } = valid;
            await register(ref === '' ? newData : { ref, ...newData }, navigate);
        } catch (error) {
            console.error('Lỗi validate:', error);
        }
    };

    const handleLogin = async (e) => {
        try {
            const valid = await form.validateFields();
            e.preventDefault();
            await login(valid, dispatch, navigate);
        } catch (error) {
            console.error('Lỗi validate:', error);
        }
    };

    const handleForget = async (e) => {
        try {
            const valid = await form2.validateFields();
            e.preventDefault();
            await requestResetPassword(valid);
        } catch (error) {
            console.error('Lỗi validate:', error);
        }
    };

    const handleReset = async (e) => {
        try {
            const valid = await form.validateFields();
            e.preventDefault();
            await updatePassword({ ...valid, token }, navigate);
        } catch (error) {
            console.error('Lỗi validate:', error);
        }
    };

    return (
        <div>
            <div className="login-div motion">
                <img src={images.dangnhap} alt="" />
                <div className="login-frame">
                    <p className="text-center title">
                        {mode === 'login' ? 'Đăng nhập' : mode === 'register' ? 'Đăng ký' : 'Đặt lại mật khẩu'}
                    </p>
                    <div className="bar-design">
                        <div className="bar-mini"></div>
                    </div>
                    {mode === 'login' ? (
                        <>
                            <Form form={form} className="input-div">
                                <Form.Item
                                    name="account"
                                    rules={[{ required: true, message: 'Vui lòng nhập tài khoản' }]}
                                >
                                    <Input className="input-login-decor" placeholder="Tài khoản" />
                                </Form.Item>
                                <Form.Item
                                    name="password"
                                    rules={[{ required: true, message: 'Vui lòng nhập mật khẩu' }]}
                                >
                                    <Input.Password className="input-login-decor" placeholder="Mật khẩu" />
                                </Form.Item>
                                {/* <div> */}
                                <Form.Item className="mt-3">
                                    <Button htmlType="submit" className="button-login" onClick={handleLogin}>
                                        <b>Đăng nhập</b>
                                    </Button>
                                </Form.Item>
                                {/* </div> */}
                                <div className="d-flex align-items-center justify-content-between">
                                    <div
                                        className={`forget-color-default ${forget ? 'forget-color' : ''}`}
                                        onClick={() => setForget((pre) => !pre)}
                                    >
                                        <p>Quên mật khẩu?</p>
                                    </div>
                                    <p className="mt-2">
                                        Bạn chưa có tài khoản?
                                        <Link to={'/sign-up'} className="ms-2 link-login">
                                            Đăng ký
                                        </Link>
                                    </p>
                                </div>
                            </Form>
                            <Form form={form2} className={`input-div forget ${forget ? 'show-forget' : ''}`}>
                                <p>Vui lòng nhập lại email của bạn để nhận được hướng dẫn lấy lại mật khẩu</p>
                                <Form.Item name="email" rules={[{ required: true, message: 'Vui lòng nhập email' }]}>
                                    <Input className="input-login-decor" placeholder="Email" />
                                </Form.Item>
                                <Form.Item className="mt-3">
                                    <Button htmlType="submit" className="button-login" onClick={handleForget}>
                                        <b>Lấy lại mật khẩu</b>
                                    </Button>
                                </Form.Item>
                            </Form>
                        </>
                    ) : mode === 'register' ? (
                        <Form form={form} className="input-div">
                            <Form.Item name="name" rules={[{ required: true, message: 'Vui lòng nhập họ và tên' }]}>
                                <Input className="input-login-decor" placeholder="Nhập họ và tên" />
                            </Form.Item>
                            <Form.Item
                                name="phone"
                                rules={[{ required: true, message: 'Vui lòng nhập số điện thoại' }]}
                            >
                                <Input className="input-login-decor" placeholder="Nhập số điện thoại" />
                            </Form.Item>
                            <Form.Item name="email" rules={[{ required: true, message: 'Vui lòng nhập email' }]}>
                                <Input className="input-login-decor" placeholder="Nhập email" />
                            </Form.Item>
                            <Form.Item name="ref">
                                <Input
                                    className="input-login-decor"
                                    placeholder="Nhập mã giới thiệu"
                                    disabled={refCode}
                                />
                            </Form.Item>
                            <Form.Item name="password" rules={[{ required: true, message: 'Vui lòng nhập mật khẩu' }]}>
                                <Input.Password className="input-login-decor" placeholder="Nhập mật khẩu" />
                            </Form.Item>
                            <Form.Item
                                name="confirmPassword"
                                dependencies={['password']}
                                rules={[
                                    { required: true, message: 'Vui lòng nhập lại mật khẩu' },
                                    ({ getFieldValue }) => ({
                                        validator(_, value) {
                                            if (!value || getFieldValue('password') === value) {
                                                return Promise.resolve();
                                            }
                                            return Promise.reject(new Error('Mật khẩu không khớp'));
                                        },
                                    }),
                                ]}
                            >
                                <Input.Password className="input-login-decor" placeholder="Nhập lại mật khẩu" />
                            </Form.Item>
                            <div>
                                <Form.Item
                                    name="check"
                                    valuePropName="checked"
                                    rules={[
                                        {
                                            validator: (_, value) =>
                                                value
                                                    ? Promise.resolve()
                                                    : Promise.reject(
                                                          new Error(
                                                              'Vui lòng đọc và chấp nhận Chính sách & điều khoản sử dụng',
                                                          ),
                                                      ),
                                        },
                                    ]}
                                >
                                    <Checkbox>
                                        Tôi đã đọc và đồng ý với{' '}
                                        <Link className="link-login">Chính sách & điều khoản sử dụng</Link>
                                    </Checkbox>
                                </Form.Item>
                                <Button htmlType="submit" className="button-login" onClick={handleRegister}>
                                    <b>Đăng ký tài khoản</b>
                                </Button>
                            </div>
                            <p className="text-center mt-2">
                                Bạn đã có tài khoản?
                                <Link to={'/sign-in'} className="ms-2 link-login">
                                    Đăng nhập
                                </Link>
                            </p>
                        </Form>
                    ) : (
                        <Form form={form} className="input-div">
                            <Form.Item
                                name="password"
                                rules={[{ required: true, message: 'Vui lòng nhập mật khẩu mới' }]}
                            >
                                <Input.Password className="input-login-decor" placeholder="Mật khẩu mới" />
                            </Form.Item>
                            <Form.Item
                                name="confirm"
                                dependencies={['password']}
                                rules={[
                                    { required: true, message: 'Vui lòng nhập lại mật khẩu' },
                                    ({ getFieldValue }) => ({
                                        validator(_, value) {
                                            if (!value || getFieldValue('password') === value) {
                                                return Promise.resolve();
                                            }
                                            return Promise.reject(new Error('Mật khẩu không khớp'));
                                        },
                                    }),
                                ]}
                            >
                                <Input.Password className="input-login-decor" placeholder="Nhập lại mật khẩu" />
                            </Form.Item>
                            <Form.Item className="mt-3">
                                <Button htmlType="submit" className="button-login" onClick={handleReset}>
                                    <b>Cập nhật</b>
                                </Button>
                            </Form.Item>
                            <div>
                                <p className="mt-2 text-center">
                                    Bạn đã có tài khoản?
                                    <Link to={'/sign-in'} className="ms-2 link-login">
                                        Đăng nhập
                                    </Link>
                                </p>
                                <p className="mt-2 text-center">
                                    Bạn chưa có tài khoản?
                                    <Link to={'/sign-up'} className="ms-2 link-login">
                                        Đăng ký
                                    </Link>
                                </p>
                            </div>
                        </Form>
                    )}
                </div>
            </div>
        </div>
    );
};

export default AuthForm;
