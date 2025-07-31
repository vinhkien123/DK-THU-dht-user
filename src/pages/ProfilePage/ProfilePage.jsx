import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import dayjs from 'dayjs';
import React, { useEffect, useState } from 'react';
import { IoIosCloseCircle } from 'react-icons/io';
import { IoWarningOutline } from 'react-icons/io5';
import images from '~/assets/images';
import DhtPoints from '~/components/DhtPoints/DhtPoints';
import EnergySavings from '~/components/EnergySavings/EnergySavings';
import Firework from '~/components/Firework/Firework';
import Loading from '~/components/Loading/Loading';
import SystemPoints from '~/components/SystemPoints/SystemPoints';
import TransferPersonalPoints from '~/components/TransferPersonalPoints/TransferPersonalPoints';
import WalletItem from '~/components/WalletItem/WalletItem';
import { useProfile } from '~/hooks/useProfile';
import { clearConfetti } from '~/services/AuthServices';
import { numberWithDots } from '~/utils/numberWithDots';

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
        levelOld: 0,
        levelNew: 0,
        maxOut: 0,
    });
    const [show, setShow] = useState(true);
    const [firework, setFirework] = useState(false);
    // const [ani, setAni] = useState(false);

    const { data: profile, refetch, isLoading } = useProfile();

    useEffect(() => {
        if (profile && profile.confetti && profile.confetti !== null) {
            if (profile.confetti.newLevel > profile.confetti.oldLevel) {
                setFirework(true);
            }
        }
    }, [profile]);

    useEffect(() => {
        const fetch = async () => {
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
                    levelOld: profile.confetti ? profile.confetti.oldLevel : profile.level,
                    levelNew: profile.confetti && profile.confetti.newLevel,
                    maxOut: profile.maxOut,
                });
            }
        };
        fetch();
    }, [profile]);
    console.log(info);

    // useEffect(() => {
    //     if (ani) {
    //         const el = document.getElementById('star');
    //         if (el) {
    //             el.scrollIntoView({
    //                 behavior: 'smooth',
    //                 block: 'nearest',
    //                 inline: 'nearest',
    //             });
    //         }
    //     }
    // });

    useEffect(() => {
        if (firework) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }

        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [firework]);

    const handleClose = async () => {
        setFirework(false);
        // setAni(true);
        await clearConfetti();
        refetch();
    };

    if (isLoading) {
        return <Loading />;
    }

    return (
        <div className="motion">
            <Firework show={firework} handleClose={() => handleClose()} level={info.levelNew} />
            <div className="profile-container">
                {profile?.pendingCommissionExpires !== null && (
                    <div className={`expires-div ${show ? 'show' : ''}`}>
                        <p className="time">
                            {numberWithDots(
                                profile?.pendingCommissionExpires.amount -
                                    profile?.pendingCommissionExpires.used_amount,
                            )}{' '}
                            điểm Hoa hồng chưa nhận sẽ hết hạn vào{' '}
                            {dayjs(profile?.pendingCommissionExpires.expired_at).format('hh:mm DD/MM/YYYY')}
                        </p>
                        <IoIosCloseCircle size={18} className="icon" onClick={() => setShow(false)} />
                    </div>
                )}

                <div className="profile-div">
                    <WalletItem img={images.dht} name="Ví DHT" point={info.wallet_dht} />
                    <WalletItem img={images.tietkiem} name="Ví tiết kiệm" point={info.wallet_saving} />
                    <WalletItem img={images.tieudung} name="Ví tiêu dùng" point={info.wallet_consuming} />
                    <WalletItem img={images.hoahong} name="Ví hoa hồng" point={info.wallet_commission} />
                    <WalletItem img={images.vimuahang} name="Ví mua hàng" point={info.wallet_shopping} />
                    <WalletItem
                        img={images.hoahongchuanhan}
                        name="Hoa hồng chưa nhận"
                        point={info.pendingCommission}
                        // expired={profile?.pendingCommissionExpires !== null && profile?.pendingCommissionExpires}
                    />
                    {/* <WalletItem img={images.doanhsohethong} name="Doanh số hệ thống" point={info.revenue} /> */}
                    <WalletItem img={images.pers} name="Doanh số cá nhân" point={info.revenuePersonal} />
                    <WalletItem img={images.team} name="Doanh số đội nhóm" point={info.revenueTeam} />
                    <WalletItem
                        id="star"
                        img={images.level}
                        name="Level"
                        levelOld={info.levelOld}
                        levelNew={info.levelNew}
                        // animation={ani}
                    />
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
                                // { value: 'wallet_dht', label: 'Ví DHT' },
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
                                    label: `Tài khoản ngân hàng`,
                                    // (thu phí ${profile?.config.withdrawFeePercent}%),
                                },
                            ]}
                            fromWallet="wallet_commission"
                            profile={profile}
                        />
                        <TransferPersonalPoints
                            title="CHUYỂN ĐIỂM HOA HỒNG CHƯA NHẬN"
                            selectOptions={[{ value: 'wallet_dht', label: 'Ví DHT' }]}
                            fromWallet="pendingCommission"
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
