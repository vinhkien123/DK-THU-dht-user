import React from 'react';
import { FaRegIdCard } from 'react-icons/fa';
import { LuLogOut } from 'react-icons/lu';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { logoutAccount } from '~/store/slices/authSlices';
import { removeAllCart } from '~/store/slices/CartSlices';
import { removeViewed } from '~/store/slices/ViewedSlices';
// import { successToast } from '~/utils/successToast';

const AccountItem = ({ onClose }) => {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleLink = (link) => {
        navigate(`${link}`);
        onClose();
    };
    const handleLogout = () => {
        // localStorage.removeItem('access_token');
        dispatch(logoutAccount());
        dispatch(removeAllCart());
        dispatch(removeViewed());
        // successToast('Đã đăng xuất!');
    };
    return (
        <div className="py-3 d-flex flex-column gap-2">
            <div onClick={() => handleLink('/account')} className="d-flex align-items-center gap-1 link-down">
                <FaRegIdCard />
                <p>Hồ sơ cá nhân</p>
            </div>
            <div
                onClick={handleLogout}
                className="d-flex align-items-center gap-1 link-down"
                style={{ cursor: 'pointer' }}
            >
                <LuLogOut />
                <p>Đăng xuất</p>
            </div>
        </div>
    );
};

export default AccountItem;
