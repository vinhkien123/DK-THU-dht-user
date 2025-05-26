import React, { useEffect, useState } from 'react';
import { FaStar } from 'react-icons/fa';
import { IoMdCopy } from 'react-icons/io';
import { IoCheckmarkDone } from 'react-icons/io5';
import images from '~/assets/images';
import { API_CONFIG } from '~/configs/apiConfig';
import { useCopy } from '~/hooks/useCopy';

const BasicAccount = ({ profile }) => {
    const [floor, setFloor] = useState();
    const { copy, handleCopy } = useCopy();

    useEffect(() => {
        if (profile) {
            if (profile.priority !== -1) {
                const f1 = profile.f1MatchRevenue;
                setFloor(profile.priority + f1);
            } else {
                const f1 = profile.f1MatchRevenue;
                f1 === 0 || f1 === 1 || f1 === 2 ? setFloor(2) : f1 === 3 ? setFloor(7) : setFloor(f1 + 4);
            }
        }
    }, [profile]);

    return (
        <div className="basic-account d-flex flex-column text-center justify-content-center align-items-center">
            <div className="avatar">
                {profile && profile.avatar !== null ? (
                    <img className="avatar" src={`${API_CONFIG.AVATAR_URL}/${profile?.avatar}`} alt="" />
                ) : (
                    <img className="avatar" src={images.avatar} alt="" />
                )}
                <div className="number-banner">
                    <p>{floor}</p>
                </div>
            </div>
            {/* <div> */}
            <b>{profile?.full_name.toUpperCase()}</b>
            <p>{profile?.phone}</p>
            <div className="d-flex">
                {Array.from({ length: profile?.level }, (_, i) => (
                    <FaStar className="mt-0" key={i} color="#4f7f12" />
                ))}
            </div>
            {copy ? (
                <div
                    className="d-flex align-items-center gap-1 mt-2"
                    style={{ cursor: 'pointer', fontSize: '0.9rem', padding: '1px' }}
                >
                    <IoCheckmarkDone />
                    <p>Đã sao chép</p>
                </div>
            ) : (
                <div
                    onClick={() => handleCopy(`${API_CONFIG.SOCKET_URL}/sign-up?refCode=${profile?.refCode}`)}
                    className="d-flex align-items-center gap-1 mt-2 button-link"
                >
                    <IoMdCopy />
                    <p>Link giới thiệu</p>
                </div>
            )}
        </div>
    );
};

export default BasicAccount;
