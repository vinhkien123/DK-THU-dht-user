import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import React, { useEffect, useState } from 'react';
import Swal from 'sweetalert2';
import images from '~/assets/images';
import DhtPoints from '~/components/DhtPoints/DhtPoints';
import EnergySavings from '~/components/EnergySavings/EnergySavings';
import Firework from '~/components/Firework/Firework';
import SystemPoints from '~/components/SystemPoints/SystemPoints';
import TransferPersonalPoints from '~/components/TransferPersonalPoints/TransferPersonalPoints';
import WalletItem from '~/components/WalletItem/WalletItem';
import { useProfile } from '~/hooks/useProfile';

const ProfilePage = () => {
    const [info, setInfo] = useState({
        wallet_dht: 0,
        wallet_saving: 0,
        wallet_consuming: 0,
        wallet_commission: 0,
        wallet_shopping: 0,
        pendingCommission: 0,
        revenue: 0,
        revenuePersonal: 0,
        revenueTeam: 0,
        level: 0,
        maxOut: 0,
    });

    const [firework, setFirework] = useState(false);

    const { data: profile } = useProfile();

    useEffect(() => {
        if (profile && profile.confetti) {
            if (profile.confetti.newLevel > profile.confetti.oldLevel) {
                setFirework(true);
                // Swal.fire({
                //     title: `Chúc mừng bạn đã lên level ${profile.confetti.newLevel}.`,

                //     color: 'var(--primary)',
                // });
            }
        }
    }, [profile]);

    useEffect(() => {
        const fetch = async () => {
            // const data = await profile();
            if (profile) {
                setInfo({
                    wallet_dht: profile.wallet_dht,
                    wallet_saving: profile.wallet_saving,
                    wallet_consuming: profile.wallet_consuming,
                    wallet_commission: profile.wallet_commission,
                    wallet_shopping: profile.wallet_shopping,
                    pendingCommission: profile.pendingCommission,
                    revenue: profile.revenue,
                    revenuePersonal: profile.revenuePersonal,
                    revenueTeam: profile.revenueTeam,
                    level: profile.level,
                    maxOut: profile.maxOut,
                });
            }
        };
        fetch();
    }, [profile]);

    return (
        <div>
            {firework && <Firework />}
            <div className="profile-container">
                <div className="profile-div">
                    <WalletItem img={images.dht} name="Ví DHT" point={info.wallet_dht} />
                    <WalletItem img={images.tietkiem} name="Ví tiết kiệm" point={info.wallet_saving} />
                    <WalletItem img={images.tieudung} name="Ví tiêu dùng" point={info.wallet_consuming} />
                    <WalletItem img={images.hoahong} name="Ví hoa hồng" point={info.wallet_commission} />
                    <WalletItem img={images.vimuahang} name="Ví mua hàng" point={info.wallet_shopping} />
                    <WalletItem img={images.hoahongchuanhan} name="Hoa hồng chưa nhận" point={info.pendingCommission} />
                    <WalletItem img={images.doanhsohethong} name="Doanh số hệ thống" point={info.revenue} />
                    <WalletItem img={images.pers} name="Doanh số cá nhân" point={info.revenuePersonal} />
                    <WalletItem img={images.team} name="Doanh số đội nhóm" point={info.revenueTeam} />
                    <WalletItem img={images.level} name="Level" level={info.level} />
                    <WalletItem img={images.maxout} name="Max out" point={info.maxOut} />
                </div>
                <hr className="my-5" />
                <div className="profile-div-2">
                    <div className="profile-item">
                        <DhtPoints />
                        <SystemPoints profile={profile} />
                        <TransferPersonalPoints
                            title="CHUYỂN ĐIỂM VÍ TIÊU DÙNG"
                            selectOptions={[
                                { value: 'wallet_dht', label: 'Ví DHT' },
                                { value: 'wallet_commission', label: 'Ví hoa hồng' },
                            ]}
                            fromWallet="wallet_consuming"
                            profile={profile}
                        />
                    </div>
                    <div className="profile-item">
                        <TransferPersonalPoints
                            title="CHUYỂN ĐIỂM VÍ HOA HỒNG"
                            selectOptions={[
                                { value: 'wallet_dht', label: 'Ví DHT' },
                                {
                                    value: 'bank_account',
                                    label: `Tài khoản ngân hàng (thu phí ${profile?.config.withdrawFeePercent}%)`,
                                },
                            ]}
                            fromWallet="wallet_commission"
                            profile={profile}
                        />
                        {/* <UnCommissionPoints /> */}
                        {profile?.config.isShowExtraCashback === 1 && <EnergySavings profile={profile} />}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProfilePage;
