import React, { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import images from '~/assets/images';
import BankAccountForm from '~/components/BankAccountForm/BankAccountForm';
import IdForm from '~/components/IdForm/IdForm';
import ProfileForm from '~/components/ProfileForm/ProfileForm';
import { API_CONFIG } from '~/configs/apiConfig';
import { profile } from '~/services/AuthServices';
import { uploadAvatar } from '~/services/UserServices';
import { loginSuccess } from '~/store/slices/authSlices';
import { successToast } from '~/utils/successToast';

const EditAccountPage = () => {
    const user = useSelector((state) => state.auth.user);
    const inputFile = useRef(null);
    const [avatar, setAvatar] = useState();
    const [avatarBase, setAvatarBase] = useState();
    const dispatch = useDispatch();
    // console.log(user.avatar, avatar);

    const handleFile = () => {
        inputFile.current.click();
    };

    useEffect(() => {
        return () => {
            avatar && URL.revokeObjectURL(avatar)
        }
    }, [avatar])

    const handleAvatar = (e) => {
        setAvatar(e.target.files[0]);
        setAvatarBase(URL.createObjectURL(e.target.files[0]));
    };

    const handleUpdate = async () => {
        if (avatar) {
            const formData = new FormData();
            formData.append('avatar', avatar);
            await uploadAvatar(formData, user.token);
            const data = await profile(user.token);
            dispatch(loginSuccess({ ...user, avatar: data.avatar }));
            successToast('Cập nhật avatar thành công!');
        }
    };
    // console.log(avatar);
    // console.log(user.avatar);

    return (
        <div className="edit-account-div">
            <div className="edit-account-1">
                <div className="border-account-div">
                    <h5 className="mb-3 text-decoration-underline">CẬP NHẬT ẢNH ĐẠI DIỆN</h5>
                    <div className="img-div">
                        <div className="img-div-2" onClick={handleFile}>
                            <div className="img">
                                {avatarBase ? (
                                    <img src={avatarBase} alt="" />
                                ) : user.avatar ? (
                                    <img src={`${API_CONFIG.AVATAR_URL}/${user.avatar}`} alt="" />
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
                        <div className="button-update" onClick={handleUpdate}>
                            <b>Cập nhật Avatar</b>
                        </div>
                    </div>
                </div>
                <ProfileForm />
            </div>
            <div className="edit-account-2">
                <IdForm />
                <BankAccountForm />
            </div>
        </div>
    );
};

export default EditAccountPage;
