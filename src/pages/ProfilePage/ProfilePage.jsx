import React from 'react';
import images from '~/assets/images';
import WalletItem from '~/components/WalletItem/WalletItem';

const ProfilePage = () => {
    return (
        <div className="profile-div">
            <WalletItem img={images.dht} name="Ví DHT" point={0} />
            <WalletItem img={images.tietkiem} name="Ví tiết kiệm" point={0} />
            <WalletItem img={images.tieudung} name="Ví tiêu dùng" point={0} />
            <WalletItem img={images.hoahong} name="Ví hoa hồng" point={0} />
            <WalletItem img={images.hoahongchuanhan} name="Hoa hồng chưa nhận" point={0} />
            <WalletItem img={images.doanhsohethong} name="Doanh số hệ thống" point={0} />
        </div>
    );
};

export default ProfilePage;
