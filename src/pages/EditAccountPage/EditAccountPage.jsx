import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Button, Form, Upload } from 'antd';
import React, { useEffect, useState } from 'react';
import images from '~/assets/images';
import BankAccountForm from '~/components/BankAccountForm/BankAccountForm';
import IdForm from '~/components/IdForm/IdForm';
import Loading from '~/components/Loading/Loading';
import ProfileForm from '~/components/ProfileForm/ProfileForm';
import { API_CONFIG } from '~/configs/apiConfig';
import { useProfile } from '~/hooks/useProfile';
import { uploadAvatar } from '~/services/UserServices';

const EditAccountPage = () => {
    // const [avatar, setAvatar] = useState();
    const [avatarBase, setAvatarBase] = useState();
    const { data: profile, isLoading } = useProfile();
    const [form] = Form.useForm();

    useEffect(() => {
        return () => {
            form.getFieldValue('avatar') && URL.revokeObjectURL(form.getFieldValue('avatar'));
        };
    }, [form]);

    const handleAvatar = (e) => {
        // console.log(e);

        const fileUrl = e.file;
        // setAvatar(fileUrl.originFileObj);
        setAvatarBase(URL.createObjectURL(fileUrl.originFileObj));
    };

    const queryClient = useQueryClient();

    const mutation = useMutation({
        mutationFn: uploadAvatar,
        onSuccess: () => {
            queryClient.refetchQueries(['profile']);
        },
    });

    const handleUpdate = async () => {
        // if (avatar) {
        // }
        try {
            const formData = new FormData();
            const valid = await form.validateFields();
            console.log(valid);

            formData.append('avatar', valid.avatar.file.originFileObj);
            mutation.mutate(formData);
        } catch (error) {
            console.error('Lỗi validate:', error);
        }
    };

    if (isLoading) {
        return <Loading />;
    }

    return (
        <div className="edit-account-div motion">
            <div className="edit-account-1">
                <div className="border-account-div">
                    <h5 className="mb-3 text-decoration-underline">CẬP NHẬT ẢNH ĐẠI DIỆN</h5>
                    <Form form={form} className="img-div">
                        <Form.Item name="avatar" rules={[{ required: true, message: 'Vui lòng chọn ảnh đại diện' }]}>
                            <Upload
                                // beforeUpload={() => false}
                                onChange={(e) => handleAvatar(e)}
                                showUploadList={false}
                            >
                                <div className="img-div-2 pointer">
                                    <div className="img select">
                                        {avatarBase ? (
                                            <img src={avatarBase} alt="" />
                                        ) : profile?.avatar !== null ? (
                                            <img src={`${API_CONFIG.AVATAR_URL}/${profile?.avatar}`} alt="" />
                                        ) : (
                                            <img src={images.avatar} alt="" />
                                        )}
                                    </div>
                                    <p>Thay ảnh</p>
                                </div>
                            </Upload>
                        </Form.Item>
                        <Form.Item>
                            <Button
                                htmlType={profile.block === 1 ? 'button' : 'submit'}
                                className={`button-update ${profile.block === 1 ? 'block' : ''}`}
                                onClick={() => profile.block !== 1 && handleUpdate()}
                            >
                                <b>Cập nhật Avatar</b>
                            </Button>
                        </Form.Item>
                    </Form>
                </div>
                <ProfileForm profile={profile} />
            </div>
            <div className="edit-account-2">
                <IdForm profile={profile} />
                <BankAccountForm profile={profile} />
            </div>
        </div>
    );
};

export default EditAccountPage;
