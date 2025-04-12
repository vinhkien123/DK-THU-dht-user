import React, { useEffect, useState } from 'react';
import images from '~/assets/images';
import CommissionPoints from '~/components/CommissionPoints/CommissionPoints';
import ConsumerWallet from '~/components/ConsumerWallet/ConsumerWallet';
import DhtPoints from '~/components/DhtPoints/DhtPoints';
import EnergySavings from '~/components/EnergySavings/EnergySavings';
import SystemPoints from '~/components/SystemPoints/SystemPoints';
import UnCommissionPoints from '~/components/UnCommissionPoints/UnCommissionPoints';
import WalletItem from '~/components/WalletItem/WalletItem';
import { profile } from '~/services/AuthServices';

const ProfilePage = () => {
    const [info, setInfo] = useState({
        wallet_dht: 0,
        wallet_saving: 0,
        wallet_consuming: 0,
        wallet_commission: 0,
        wallet_shopping: 0,
        pendingCommission: 0,
        revenue: 0,
    });

    useEffect(() => {
        const fetch = async () => {
            const data = await profile();
            setInfo({
                wallet_dht: data.wallet_dht,
                wallet_saving: data.wallet_saving,
                wallet_consuming: data.wallet_consuming,
                wallet_commission: data.wallet_commission,
                wallet_shopping: data.wallet_shopping,
                pendingCommission: data.pendingCommission,
                revenue: data.revenue,
            });
        };
        fetch();
    }, []);

    return (
        <div className="profile-container">
            <div className="profile-div">
                <WalletItem img={images.dht} name="Ví DHT" point={info.wallet_dht} />
                <WalletItem img={images.tietkiem} name="Ví tiết kiệm" point={info.wallet_saving} />
                <WalletItem img={images.tieudung} name="Ví tiêu dùng" point={info.wallet_consuming} />
                <WalletItem img={images.hoahong} name="Ví hoa hồng" point={info.wallet_commission} />
                <WalletItem img={images.vimuahang} name="Ví mua hàng" point={info.wallet_shopping} />
                <WalletItem img={images.hoahongchuanhan} name="Hoa hồng chưa nhận" point={info.pendingCommission} />
                <WalletItem img={images.doanhsohethong} name="Doanh số hệ thống" point={info.revenue} />
            </div>
            <hr className="my-5" />
            <div className="profile-div-2">
                <div className="profile-item">
                    <DhtPoints />
                    <SystemPoints />
                    <ConsumerWallet />
                </div>
                <div className="profile-item">
                    <CommissionPoints />
                    <UnCommissionPoints />
                    <EnergySavings />
                </div>
            </div>
        </div>
    );
};

export default ProfilePage;
