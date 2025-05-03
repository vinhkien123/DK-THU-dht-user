import { Button, Form, Input } from 'antd';
import React from 'react';
import Loading from '~/components/Loading/Loading';
import { useProfile } from '~/hooks/useProfile';
import { changePassword } from '~/services/AuthServices';

const PasswordPage = () => {
    const { data: profile, isLoading } = useProfile();
    const [form] = Form.useForm();

    const handleUpdate = async () => {
        try {
            const valid = await form.validateFields();
            const { confirm, ...data } = valid;
            if (await changePassword(data)) {
                form.resetFields();
            }
        } catch (error) {
            console.error('Lỗi validate:', error);
        }
        // setConfirmPass('');
        // setNewPassword('');
        // setPassword('');
    };

    if (isLoading) {
        return <Loading />;
    }
    // console.log(confirmPass, newPassword);

    return (
        <div className="motion">
            <h5>Đổi mật khẩu</h5>
            <hr />
            <Form form={form} layout="vertical" className="d-flex flex-column gap-3">
                {/* <div className="input-item-column">
                    <label htmlFor="pass1">
                        Mật khẩu hiện tại <span style={{ color: 'red' }}>*</span>
                    </label>
                    <InputPassword
                        id="pass1"
                        placeholder="Nhập mật khẩu hiện tại"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                </div> */}
                <Form.Item
                    name="password"
                    label={<b>Mật khẩu hiện tại</b>}
                    rules={[
                        {
                            required: true,
                            message: 'Vui lòng nhập mật khẩu hiện tại',
                        },
                    ]}
                >
                    <Input.Password placeholder="Nhập mật khẩu hiện tại" />
                </Form.Item>
                <Form.Item
                    name="newPassword"
                    label={<b>Mật khẩu mới</b>}
                    rules={[
                        {
                            required: true,
                            message: 'Vui lòng nhập mật khẩu mới',
                        },
                    ]}
                >
                    <Input.Password placeholder="Nhập mật khẩu mới" />
                </Form.Item>
                <Form.Item
                    name="confirm"
                    label={<b>Xác nhận mật khẩu mới</b>}
                    dependencies={['password']}
                    rules={[
                        {
                            required: true,
                            message: 'Vui lòng nhập mật khẩu mới',
                        },
                        ({ getFieldValue }) => ({
                            validator(_, value) {
                                if (!value || getFieldValue('newPassword') === value) {
                                    return Promise.resolve();
                                }
                                return Promise.reject(new Error('Mật khẩu không khớp với mật khẩu mới'));
                            },
                        }),
                    ]}
                >
                    <Input.Password placeholder="Xác nhận mật khẩu mới" />
                </Form.Item>
                <Form.Item>
                    <Button
                        className={`button-update ${profile.block === 1 ? 'block' : ''}`}
                        onClick={() => profile.block !== 1 && handleUpdate()}
                        style={{ width: 'fit-content' }}
                    >
                        <b>Cập nhật</b>
                    </Button>
                </Form.Item>
            </Form>
        </div>
    );
};

export default PasswordPage;
