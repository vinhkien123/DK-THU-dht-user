import { useMutation, useQueryClient } from '@tanstack/react-query';
import dayjs from 'dayjs';
import React, { useEffect, useState } from 'react';
import { updateInfo } from '~/services/AuthServices';
import { getDistricts, getProvinces, getWards } from '~/services/UserServices';
import { dateFormat } from '~/utils/dateFormat';
import customParseFormat from 'dayjs/plugin/customParseFormat';
import Form from 'antd/es/form/Form';
import { DatePicker } from 'antd';
// import DatePicker from 'react-datepicker';
// import 'react-datepicker/dist/react-datepicker.css';
dayjs.extend(customParseFormat);

const ProfileForm = ({ profile }) => {
    // const user = useSelector((state) => state.auth.user);
    const [info, setInfo] = useState({
        full_name: '',
        gender: 0,
        birthday: '',
        address: '',
    });

    const [provinces, setProvinces] = useState([]);
    const [province, setProvince] = useState('00');
    const [districts, setDistricts] = useState([]);
    const [district, setDistrict] = useState('000');
    const [wards, setWards] = useState([]);
    const [ward, setWard] = useState('00000');
    // const [gender, setGender] = useState(0);

    useEffect(() => {
        const fetch = async () => {
            // const data = await profile();
            if (profile) {
                setInfo({
                    full_name: profile.full_name,
                    gender: profile.gender,
                    birthday: dayjs(profile.birthday, 'DD/MM/YYYY'),
                    address: profile.address,
                });
                setProvince(profile.province);
                setDistrict(profile.district);
                setWard(profile.ward);
            }
        };
        fetch();
    }, [profile]);

    useEffect(() => {
        const fetch = async () => {
            const data = await getProvinces();
            // console.log(data);
            setProvinces(data);
        };
        fetch();
    }, []);

    useEffect(() => {
        const fetch = async () => {
            if (province !== '00') {
                const data = await getDistricts(province);
                setDistricts(data);
            }
        };
        fetch();
    }, [province]);

    useEffect(() => {
        const fetch = async () => {
            if (province !== '00' && district !== '000') {
                const data = await getWards(province, district);
                setWards(data);
            }
        };
        fetch();
    }, [province, district]);

    const handleProvince = (e) => {
        const code = e.target.value;
        setProvince(code);
        setDistrict('000');
        setWard('00000');
    };

    const handleDistrict = (e) => {
        const code = e.target.value;
        setDistrict(code);
        setWard('00000');
    };

    const handleWard = (e) => {
        setWard(e.target.value);
    };

    const handleInfo = (e) => {
        const { name, value } = e.target;
        setInfo((pre) => ({
            ...pre,
            [name]: name === 'full_name' ? (value.length > 50 ? value.slice(0, 50) : value) : value,
        }));
    };

    const queryClient = useQueryClient();

    const mutation = useMutation({
        mutationFn: updateInfo,
        onSuccess: () => {
            queryClient.refetchQueries(['profile']);
        },
    });

    const handleUpdate = async () => {
        mutation.mutate({
            ...info,
            gender: Number(info.gender),
            birthday: info.birthday ? dateFormat(info.birthday) : undefined,
            province,
            district,
            ward,
        });
    };
    // console.log({ ...info, birthday: dateFormat(info.birthday), province, district, ward });
    console.log(info.birthday !== '' ? dayjs(info.birthday, 'DD/MM/YYYY') : null);
    console.log(info.birthday);

    return (
        <div className="border-account-div">
            <h5 className="mb-3 text-decoration-underline">CẬP NHẬT THÔNG TIN CÁ NHÂN</h5>
            <div className="d-flex flex-column gap-3">
                <div className="input-item-column">
                    <label htmlFor="name">
                        Họ và tên <span style={{ color: 'red' }}>*</span>
                    </label>
                    <input
                        type="text"
                        id="name"
                        placeholder="Nhập họ và tên"
                        className="input-decor"
                        value={info.full_name}
                        name="full_name"
                        onChange={handleInfo}
                    />
                </div>
                <div className="d-flex gap-3">
                    <div>
                        <input
                            type="radio"
                            id="male"
                            value={0}
                            checked={info.gender === 0 || info.gender === '0'}
                            onChange={handleInfo}
                            name="gender"
                        />
                        <label htmlFor="male" className="ms-1">
                            <b>Nam</b>
                        </label>
                    </div>
                    <div>
                        <input
                            type="radio"
                            id="female"
                            value={1}
                            checked={info.gender === 1 || info.gender === '1'}
                            onChange={handleInfo}
                            name="gender"
                        />
                        <label htmlFor="female" className="ms-1">
                            <b>Nữ</b>
                        </label>
                    </div>
                </div>
                <div className="input-item-column input-date">
                    <label htmlFor="birth">
                        Ngày sinh <span style={{ color: 'red' }}>*</span>
                    </label>
                    {/* <input
                        type="date"
                        id="birth"
                        placeholder="Nhập ngày sinh"
                        className="input-decor"
                        value={info.birthday}
                        name="birthday"
                        onChange={handleInfo}
                    /> */}

                    {/* <DatePicker
                        id="birth"
                        placeholderText="Nhập ngày sinh"
                        selected={info.birthday !== '' ? info.birthday : null}
                        dateFormat="dd/MM/yyyy"
                        className="input-decor"
                        onChange={(date) =>
                            setInfo((pre) => ({
                                ...pre,
                                birthday: date,
                            }))
                        }
                        todayButton="Hôm nay"
                    /> */}
                    <DatePicker
                        value={info.birthday}
                        className="no-style input-decor"
                        placeholder="Nhập ngày sinh"
                        format="DD/MM/YYYY"
                        onChange={(date) => handleInfo({ target: { name: 'birthday', value: date } })}
                    />
                </div>
                <div className="input-item-column">
                    <label htmlFor="phone">
                        Số điện thoại <span style={{ color: 'red' }}>*</span>
                    </label>
                    <input
                        type="text"
                        id="phone"
                        placeholder="Nhập số điện thoại"
                        className="input-decor"
                        value={profile?.phone}
                        disabled
                    />
                </div>
                <div className="input-item-column">
                    <label htmlFor="email">
                        Email <span style={{ color: 'red' }}>*</span>
                    </label>
                    <input
                        type="email"
                        id="email"
                        placeholder="Nhập email"
                        className="input-decor"
                        value={profile?.email}
                        disabled
                    />
                </div>
                <div className="input-item-column">
                    <label htmlFor="province">
                        Tỉnh/Thành phố <span style={{ color: 'red' }}>*</span>
                    </label>
                    <select
                        type="text"
                        id="province"
                        placeholder="Chọn tỉnh/thành phố"
                        className="input-decor select-option"
                        value={province}
                        onChange={handleProvince}
                    >
                        <option value="0">---Chọn Tỉnh/Thành phố---</option>
                        {provinces.map((item) => (
                            <option key={item.id} value={item.id}>
                                {item.name}
                            </option>
                        ))}
                    </select>
                </div>
                <div className="input-item-column">
                    <label htmlFor="district">
                        Quận/Huyện <span style={{ color: 'red' }}>*</span>
                    </label>
                    <select
                        type="text"
                        id="district"
                        placeholder="Chọn Quận/Huyện"
                        className="input-decor select-option"
                        value={district}
                        onChange={handleDistrict}
                    >
                        <option value="000">---Chọn Quận/Huyện---</option>
                        {districts.map((item) => (
                            <option key={item.id} value={item.id}>
                                {item.name}
                            </option>
                        ))}
                    </select>
                </div>
                <div className="input-item-column">
                    <label htmlFor="ward">
                        Phường/Xã <span style={{ color: 'red' }}>*</span>
                    </label>
                    <select
                        type="text"
                        id="ward"
                        placeholder="Chọn Phường/Xã"
                        className="input-decor select-option"
                        value={ward}
                        onChange={handleWard}
                    >
                        <option value="00000">---Chọn Phường/Xã---</option>
                        {wards.map((item) => (
                            <option key={item.id} value={item.id}>
                                {item.name}
                            </option>
                        ))}
                    </select>
                </div>
                <div className="input-item-column">
                    <label htmlFor="address">
                        Địa chỉ <span style={{ color: 'red' }}>*</span>
                    </label>
                    <input
                        type="text"
                        id="address"
                        placeholder="Nhập địa chỉ"
                        className="input-decor"
                        name="address"
                        value={info.address}
                        onChange={handleInfo}
                    />
                </div>
                <div
                    className={`button-update ${profile.block === 1 ? 'block' : ''}`}
                    onClick={() => profile.block !== 1 && handleUpdate()}
                    style={{ width: 'fit-content' }}
                >
                    <b>Cập nhật</b>
                </div>
            </div>
        </div>
    );
};

export default ProfileForm;
