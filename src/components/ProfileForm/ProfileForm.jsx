import { useMutation, useQueryClient } from '@tanstack/react-query';
import dayjs from 'dayjs';
import React, { useEffect, useState } from 'react';
import { updateInfo } from '~/services/AuthServices';
import { getDistricts, getProvinces, getWards } from '~/services/UserServices';
import customParseFormat from 'dayjs/plugin/customParseFormat';
import { Button, DatePicker, Form, Input, Radio, Select } from 'antd';
dayjs.extend(customParseFormat);

const ProfileForm = ({ profile }) => {
    const [form] = Form.useForm();

    const [provinces, setProvinces] = useState([]);
    const [districts, setDistricts] = useState([]);
    const [wards, setWards] = useState([]);

    useEffect(() => {
        const fetch = async () => {
            if (profile) {
                form.setFieldsValue({
                    full_name: profile.full_name,
                    gender: profile.gender,
                    birthday: profile.birthday ? dayjs(profile.birthday, 'DD/MM/YYYY') : '',
                    address: profile.address,
                    phone: profile.phone,
                    email: profile.email,
                    province: profile.province !== '00' ? profile.province : null,
                    district: profile.district !== '000' ? profile.district : null,
                    ward: profile.ward !== '00000' ? profile.ward : null,
                });
            }
        };
        fetch();
    }, [profile, form]);

    useEffect(() => {
        const fetch = async () => {
            const data = await getProvinces();
            // console.log(data);
            setProvinces(data);
        };
        fetch();
    }, []);

    const handelProvince = async (e) => {
        form.setFieldsValue({ province: e });
        const data = await getDistricts(e);
        setDistricts(data);
        form.setFieldsValue({ district: null });
        form.setFieldsValue({ ward: null });
    };

    const handleDistrict = async (e) => {
        form.setFieldsValue({ district: e });
        const data = await getWards(form.getFieldsValue().province, e);
        // console.log(e, data);

        setWards(data);
        form.setFieldsValue({ ward: null });
    };

    useEffect(() => {
        const fetch = async () => {
            const province = form.getFieldsValue().province;
            if (province !== null) {
                const data = await getDistricts(province);
                setDistricts(data);
            }
        };
        fetch();
    }, [form]);

    useEffect(() => {
        const fetch = async () => {
            const province = form.getFieldsValue().province;
            const district = form.getFieldsValue().district;
            if (province !== null && district !== null) {
                const data = await getWards(province, district);
                setWards(data);
            }
        };
        fetch();
    }, [form]);

    const queryClient = useQueryClient();

    const mutation = useMutation({
        mutationFn: updateInfo,
        onSuccess: () => {
            queryClient.refetchQueries(['profile']);
        },
    });

    const handleUpdate = async () => {
        try {
            const valid = await form.validateFields();
            const { birthday, ...data } = valid;
            mutation.mutate({ ...data, birthday: dayjs(birthday).format('DD/MM/YYYY') });
        } catch (error) {
            console.error('Lỗi validate:', error);
        }
    };

    return (
        <div className="border-account-div">
            <h5 className="mb-3">CẬP NHẬT THÔNG TIN CÁ NHÂN</h5>
            <Form form={form} layout="vertical" className="d-flex flex-column gap-3" rules={[{ required: true }]}>
                <Form.Item
                    label={<b>Họ và tên</b>}
                    name="full_name"
                    rules={[{ required: true, message: 'Vui lòng nhập họ và tên' }]}
                >
                    <Input placeholder="Nhập họ và tên" name="full_name" maxLength={50} />
                </Form.Item>
                <Form.Item name="gender">
                    <Radio.Group>
                        <Radio value={0}>
                            <b>Nam</b>
                        </Radio>
                        <Radio value={1}>
                            <b>Nữ</b>
                        </Radio>
                    </Radio.Group>
                </Form.Item>
                <Form.Item
                    label={<b>Chọn ngày sinh</b>}
                    name="birthday"
                    rules={[{ required: true, message: 'Vui lòng chọn ngày sinh' }]}
                >
                    <DatePicker style={{ width: '100%' }} placeholder="Chọn ngày sinh" format="DD/MM/YYYY" />
                </Form.Item>
                <Form.Item label={<b>Số điện thoại</b>} name="phone" rules={[{ required: true }]}>
                    <Input placeholder="Nhập số điện thoại" name="phone" disabled />
                </Form.Item>
                <Form.Item label={<b>Email</b>} name="email" rules={[{ required: true }]}>
                    <Input name="email" disabled />
                </Form.Item>
                <Form.Item
                    label={<b>Tỉnh/Thành phố</b>}
                    name="province"
                    rules={[{ required: true, message: 'Vui lòng chọn tỉnh/thành phố' }]}
                >
                    <Select
                        filterOption={(input, option) => option?.children?.toLowerCase().includes(input.toLowerCase())}
                        showSearch
                        placeholder="Chọn Tỉnh/Thành phố"
                        onChange={(e) => handelProvince(e)}
                        labelInValue={false}
                        optionLabelProp="children"
                    >
                        {provinces.map((item) => (
                            <Select.Option key={item.id} value={item.id}>
                                {item.name}
                            </Select.Option>
                        ))}
                    </Select>
                </Form.Item>
                <Form.Item
                    label={<b>Quận/Huyện</b>}
                    name="district"
                    rules={[{ required: true, message: 'Vui lòng chọn quận/huyện' }]}
                >
                    <Select
                        filterOption={(input, option) => option?.children?.toLowerCase().includes(input.toLowerCase())}
                        showSearch
                        placeholder="Chọn Quận/Huyện"
                        onChange={(e) => handleDistrict(e)}
                        labelInValue={false}
                        optionLabelProp="children"
                    >
                        {districts.map((item) => (
                            <Select.Option key={item.id} value={item.id}>
                                {item.name}
                            </Select.Option>
                        ))}
                    </Select>
                </Form.Item>
                <Form.Item
                    label={<b>Phường/Xã</b>}
                    name="ward"
                    rules={[{ required: true, message: 'Vui lòng chọn phường/xã' }]}
                >
                    <Select
                        filterOption={(input, option) => option?.children?.toLowerCase().includes(input.toLowerCase())}
                        showSearch
                        placeholder="Chọn Phường/Xã"
                        labelInValue={false}
                        optionLabelProp="children"
                    >
                        {wards.map((item) => (
                            <Select.Option key={item.id} value={item.id}>
                                {item.name}
                            </Select.Option>
                        ))}
                    </Select>
                </Form.Item>
                <Form.Item
                    label={<b>Địa chỉ</b>}
                    name="address"
                    rules={[{ required: true, message: 'Vui lòng nhập địa chỉ' }]}
                >
                    <Input placeholder="Nhập địa chỉ" name="address" rules={[{ required: true }]} />
                </Form.Item>
                <Form.Item>
                    <Button
                        // htmlType="submit"
                        className={`button-update ${profile.block === 1 ? 'block' : ''}`}
                        onClick={() => profile.block !== 1 && handleUpdate()}
                        style={{ width: 'fit-content' }}
                    >
                        <b>Cập nhật</b>
                    </Button>
                </Form.Item>
            </Form>
        </div>
    );
};

export default ProfileForm;
