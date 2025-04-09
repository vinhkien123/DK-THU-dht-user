import React, { useState } from 'react';
import images from '~/assets/images';
import { sidebarItem } from '~/constants';
import { IoIosArrowUp } from 'react-icons/io';
import { useLocation, useNavigate } from 'react-router-dom';
import { alert } from '~/utils/alert';
import { useDispatch, useSelector } from 'react-redux';
import { logoutAccount } from '~/store/slices/authSlices';
import { successToast } from '~/utils/successToast';
import { removeAllCart } from '~/store/slices/CartSlices';
import { removeViewed } from '~/store/slices/ViewedSlices';
import { API_CONFIG } from '~/configs/apiConfig';

const AccountLayout = ({ children }) => {
    const user = useSelector((state) => state.auth.user);
    const navigate = useNavigate();
    const location = useLocation();
    const dispatch = useDispatch();
    const [show, setShow] = useState(false);

    const currentPath = location.pathname.replace('/account', '');

    const handleSelect = async (link) => {
        if (link !== null) {
            navigate(`/account${link}`);
        } else {
            const result = await alert('Bạn có chắc chắn đăng xuất?');

            if (result.isConfirmed) {
                dispatch(logoutAccount());
                dispatch(removeAllCart());
                dispatch(removeViewed());
                successToast('Đã đăng xuất!');
            }
        }
    };

    return (
        <div className="account-div">
            <div className="sidebar">
                <div className="menu-item first">
                    {user.avatar !== null ? (
                        <img className="avatar" src={`${API_CONFIG.AVATAR_URL}/${user.avatar}`} alt="" />
                    ) : (
                        <img className="avatar" src={images.avatar} alt="" />
                    )}
                    <p>{user.full_name}</p>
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
            <div className="account-children">{children}</div>
        </div>
    );
};

export default AccountLayout;
