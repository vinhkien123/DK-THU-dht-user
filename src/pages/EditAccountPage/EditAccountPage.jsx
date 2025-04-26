import { useMutation, useQueryClient } from '@tanstack/react-query';
import React, { useEffect, useRef, useState } from 'react';
import images from '~/assets/images';
import BankAccountForm from '~/components/BankAccountForm/BankAccountForm';
import IdForm from '~/components/IdForm/IdForm';
import Loading from '~/components/Loading/Loading';
import ProfileForm from '~/components/ProfileForm/ProfileForm';
import { API_CONFIG } from '~/configs/apiConfig';
import { useProfile } from '~/hooks/useProfile';
import { uploadAvatar } from '~/services/UserServices';

const EditAccountPage = () => {
    const inputFile = useRef(null);
    const [avatar, setAvatar] = useState();
    const [avatarBase, setAvatarBase] = useState();
    const { data: profile, isLoading } = useProfile();

    const handleFile = () => {
        inputFile.current.click();
    };

    useEffect(() => {
        return () => {
            avatar && URL.revokeObjectURL(avatar);
        };
    }, [avatar]);

    const handleAvatar = (e) => {
        setAvatar(e.target.files[0]);
        setAvatarBase(URL.createObjectURL(e.target.files[0]));
    };

    const queryClient = useQueryClient();

    const mutation = useMutation({
        mutationFn: uploadAvatar,
        onSuccess: () => {
            queryClient.refetchQueries(['profile']);
        },
    });

    const handleUpdate = async () => {
        if (avatar) {
            const formData = new FormData();
            formData.append('avatar', avatar);
            mutation.mutate(formData);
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
                    <div className="img-div">
                        <div className="img-div-2 pointer" onClick={handleFile}>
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
                            <input
                                ref={inputFile}
                                type="file"
                                id="myFile"
                                name="filename"
                                style={{ display: 'none' }}
                                onChange={handleAvatar}
                            />
                        </div>
                        <div
                            className={`button-update ${profile.block === 1 ? 'block' : ''}`}
                            onClick={() => profile.block !== 1 && handleUpdate()}
                        >
                            <b>Cập nhật Avatar</b>
                        </div>
                    </div>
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
