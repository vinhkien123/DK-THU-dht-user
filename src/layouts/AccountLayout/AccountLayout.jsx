import React, { useEffect, useState } from 'react';
import images from '~/assets/images';
import { sidebarItem } from '~/constants';
import { IoIosArrowUp, IoMdCopy } from 'react-icons/io';
import { useLocation, useNavigate } from 'react-router-dom';
import { alert } from '~/utils/alert';
import { useDispatch } from 'react-redux';
import { logoutAccount } from '~/store/slices/authSlices';
// import { successToast } from '~/utils/successToast';
import { removeAllCart } from '~/store/slices/CartSlices';
import { removeViewed } from '~/store/slices/ViewedSlices';
import { API_CONFIG } from '~/configs/apiConfig';
import { useCopy } from '~/hooks/useCopy';
import { IoCheckmarkDone, IoWarningOutline } from 'react-icons/io5';
import { useProfile } from '~/hooks/useProfile';
import Loading from '~/components/Loading/Loading';
import { FaStar } from 'react-icons/fa';

const AccountLayout = ({ children }) => {
    const { data: profile, isLoading } = useProfile();
    const navigate = useNavigate();
    const location = useLocation();
    const dispatch = useDispatch();
    const [show, setShow] = useState(false);
    const { copy, handleCopy } = useCopy();
    const [floor, setFloor] = useState();

    const currentPath = location.pathname.replace('/account', '');

    useEffect(() => {
        if (profile) {
            if (profile.priority !== -1) {
                setFloor(profile.priority);
            } else {
                const f1 = profile.f1MatchRevenue;
                f1 === 0 || f1 === 1 || f1 === 2 ? setFloor(2) : f1 === 3 ? setFloor(7) : setFloor(f1 + 4);
            }
        }
    }, [profile]);

    const handleSelect = async (link) => {
        if (link !== null) {
            navigate(`/account${link}`);
        } else {
            const result = await alert('Bạn có chắc chắn đăng xuất?');

            if (result.isConfirmed) {
                // localStorage.removeItem('access_token');
                dispatch(logoutAccount());
                dispatch(removeAllCart());
                dispatch(removeViewed());
                // successToast('Đã đăng xuất!');
            }
        }
    };

    if (isLoading) {
        return <Loading />;
    }

    return (
        <div className="account-div">
            <div className="sidebar motion">
                <div className="menu-item first">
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
                            className="d-flex align-items-center gap-1"
                            style={{ cursor: 'pointer', fontSize: '0.9rem' }}
                        >
                            <IoCheckmarkDone />
                            <p>Đã sao chép</p>
                        </div>
                    ) : (
                        <div
                            onClick={() => handleCopy(`${API_CONFIG.SOCKET_URL}/sign-up?refCode=${profile?.refCode}`)}
                            className="d-flex align-items-center gap-1 mt-2"
                            style={{
                                cursor: 'pointer',
                                fontSize: '0.9rem',
                                color: 'var(--blue-primary)',
                                border: '0.5px solid var(--blue-primary)',
                                borderRadius: '3px',
                                padding: '0 5px',
                            }}
                        >
                            <IoMdCopy />
                            <p>Link giới thiệu</p>
                        </div>
                    )}
                    {/* </div> */}
                </div>
                <div>
                    <div className={`menu-container ${show ? 'show-list' : ''}`}>
                        {sidebarItem.map((item, index) => (
                            <div
                                className="pointer"
                                key={index}
                                onClick={() => {
                                    show && item.link !== null && setShow((pre) => !pre);
                                    handleSelect(item.link);
                                }}
                            >
                                <div className="crossbar"></div>
                                <div
                                    key={index}
                                    className={`menu-item menu ${currentPath === item.link ? 'select' : ''}`}
                                >
                                    <div className="item-first">
                                        <img className="icon-menu" src={item.icon} alt="" />
                                        <p>{item.name}</p>
                                    </div>
                                    {/* {currentPath === item.link && <IoIosArrowUp className="arrow" />} */}
                                </div>
                            </div>
                        ))}
                    </div>
                    {!show && (
                        <div
                            className="one-item pointer"
                            onClick={() => {
                                setShow((pre) => !pre);
                                handleSelect(currentPath);
                            }}
                        >
                            <div className={`menu-item menu select`}>
                                <div className="item-first">
                                    <img
                                        className="icon-menu"
                                        src={sidebarItem[sidebarItem.findIndex((i) => i.link === currentPath)]?.icon}
                                        alt=""
                                    />
                                    <p>{sidebarItem[sidebarItem.findIndex((i) => i.link === currentPath)]?.name}</p>
                                </div>
                                <IoIosArrowUp className="arrow" />
                            </div>
                        </div>
                    )}
                </div>
            </div>
            <div className="d-flex flex-column">
                {profile?.block === 1 && (
                    <div className="block-div">
                        <IoWarningOutline size={24} className="icon" />
                        <h5>Tài khoản của bạn đã bị khóa</h5>
                    </div>
                )}
                <div className="account-children">{children}</div>
            </div>
        </div>
    );
};

export default AccountLayout;
