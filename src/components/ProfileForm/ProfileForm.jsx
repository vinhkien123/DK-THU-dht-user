import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { getDistricts, getProvinces, getWards } from '~/services/UserServices';

const ProfileForm = () => {
    const user = useSelector((state) => state.auth.user);
    const [info, setInfo] = useState({
        name: user.full_name,
        gender: 0,
        birth: '',
        phone: user.phone,
        email: user.email,
        nameProvince: '',
        nameDistrict: '',
        ward: '',
    });
    const [provinces, setProvinces] = useState([]);
    const [province, setProvince] = useState('');
    const [nameProvince, setNameProvince] = useState('');
    const [districts, setDistricts] = useState([]);
    const [district, setDistrict] = useState('');
    const [nameDistrict, setNameDistrict] = useState('');
    const [wards, setWards] = useState([]);
    const [ward, setWard] = useState('');
    // const [gender, setGender] = useState(0);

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
            if (province !== '') {
                const data = await getDistricts(province);
                setDistricts(data);
            }
        };
        fetch();
    }, [province]);

    useEffect(() => {
        const fetch = async () => {
            if (province !== '' && district !== '') {
                const data = await getWards(province, district);
                setWards(data);
            }
        };
        fetch();
    }, [province, district]);

    const handleProvince = (e) => {
        const code = e.target.value;
        setProvince(code);
        setDistrict('');
        setWard('');
        // const idProvince = provinces.find((item) => item.code === code);
        // setNameProvince(idProvince.name);
    };

    const handleDistrict = (e) => {
        const code = e.target.value;
        setDistrict(code);
        setWard('');
        // const idDistrict = districts.find((item) => item.code === code);
        // setNameDistrict(idDistrict.name);
    };

    const handleWard = (e) => {
        setWard(e.target.value);
    };

    const handleInfo = (e) => {
        const { name, value } = e.target;
        setInfo((pre) => ({
            ...pre,
            [name]: value,
        }));
    };
    // console.log(info);

    return (
        <div className="border-account-div">
            <h5 className="mb-3 text-decoration-underline">CẬP NHẬT THÔNG TIN CÁ NHÂN</h5>
            <div className="d-flex flex-column gap-3">
                <div className="input-item-column">
                    <label htmlFor="name">Họ và tên *</label>
                    <input
                        type="text"
                        id="name"
                        placeholder="Nhập họ và tên"
                        className="input-decor"
                        value={info.name}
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
                <div className="input-item-column">
                    <label htmlFor="birth">Ngày sinh *</label>
                    <input type="date" id="birth" placeholder="Nhập ngày sinh" className="input-decor" />
                </div>
                <div className="input-item-column">
                    <label htmlFor="phone">Số điện thoại *</label>
                    <input
                        type="text"
                        id="phone"
                        placeholder="Nhập số điện thoại"
                        className="input-decor"
                        value={info.phone}
                    />
                </div>
                <div className="input-item-column">
                    <label htmlFor="email">Email *</label>
                    <input
                        type="email"
                        id="email"
                        placeholder="Nhập email"
                        className="input-decor"
                        value={info.email}
                    />
                </div>
                <div className="input-item-column">
                    <label htmlFor="province">Tỉnh/Thành phố *</label>
                    <select
                        type="text"
                        id="province"
                        placeholder="Chọn tỉnh/thành phố"
                        className="input-decor select-option"
                        value={province}
                        onChange={handleProvince}
                    >
                        <option value="">---Chọn Tỉnh/Thành phố---</option>
                        {provinces.map((item) => (
                            <option key={item.id} value={item.id}>
                                {item.name}
                            </option>
                        ))}
                    </select>
                </div>
                <div className="input-item-column">
                    <label htmlFor="district">Quận/Huyện *</label>
                    <select
                        type="text"
                        id="district"
                        placeholder="Chọn Quận/Huyện"
                        className="input-decor select-option"
                        value={district}
                        onChange={handleDistrict}
                    >
                        <option value="">---Chọn Quận/Huyện---</option>
                        {districts.map((item) => (
                            <option key={item.id} value={item.id}>
                                {item.name}
                            </option>
                        ))}
                    </select>
                </div>
                <div className="input-item-column">
                    <label htmlFor="ward">Phường/Xã *</label>
                    <select
                        type="text"
                        id="ward"
                        placeholder="Chọn Phường/Xã"
                        className="input-decor select-option"
                        value={ward}
                        onChange={handleWard}
                    >
                        <option value="">---Chọn Phường/Xã---</option>
                        {wards.map((item) => (
                            <option key={item.id} value={item.id}>
                                {item.name}
                            </option>
                        ))}
                    </select>
                </div>
                <div className="input-item-column">
                    <label htmlFor="address">Địa chỉ *</label>
                    <input type="text" id="address" placeholder="Nhập địa chỉ" className="input-decor" />
                </div>
                <div className="button-update" style={{ width: 'fit-content' }}>
                    <b>Cập nhật</b>
                </div>
            </div>
        </div>
    );
};

export default ProfileForm;
