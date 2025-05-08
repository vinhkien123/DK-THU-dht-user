import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Button, Form, Input, Upload } from 'antd';
import React, { useEffect, useState } from 'react';
import Swal from 'sweetalert2';
import images from '~/assets/images';
import { API_CONFIG } from '~/configs/apiConfig';
import { updateKYCInfo } from '~/services/UserServices';
import { justNumbers } from '~/utils/justNumbers';

const IdForm = ({ profile }) => {
    const [form] = Form.useForm();
    const [frontBase, setFrontBase] = useState();
    const [backside, setBackside] = useState();
    const [kyc, setKyc] = useState();
    const [again, setAgain] = useState(false);

    useEffect(() => {
        if (profile?.kyc) {
            setAgain(true);
        }
    }, [profile]);

    useEffect(() => {
        if (profile?.kyc) {
            const kycProfile = JSON.parse(profile.kyc);

            if (again) {
                form.setFieldsValue({
                    documentId: kycProfile.documentId,
                    frontImage: kycProfile.frontImage,
                    backImage: kycProfile.backImage,
                    selfieImage: kycProfile.selfieImage,
                });
            } else {
                form.setFieldsValue({
                    documentId: '',
                    frontImage: null,
                    backImage: null,
                    selfieImage: null,
                });
                setFrontBase();
                setBackside();
                setKyc();
            }
        }
    }, [again, profile, form]);

    const queryClient = useQueryClient();

    const mutation = useMutation({
        mutationFn: updateKYCInfo,
        onSuccess: () => {
            queryClient.refetchQueries(['profile']);
        },
    });

    const handleAgain = () => {
        Swal.fire({
            title: 'Bạn có chắc muốn thay đổi thông tin KYC?',
            showDenyButton: true,
            confirmButtonText: 'Đồng ý',
            denyButtonText: `Đóng`,
            confirmButtonColor: 'var(--primary)',
            // denyButtonColor: 
        }).then((result) => {
            if (result.isConfirmed) {
                setAgain(false);
            }
        });
    };

    const handleChange = (info, fieldName) => {
        const fileUrl = info.file;
        if (fieldName === 'frontImage') {
            setFrontBase(URL.createObjectURL(fileUrl.originFileObj));
        } else if (fieldName === 'backImage') {
            setBackside(URL.createObjectURL(fileUrl.originFileObj));
        } else {
            setKyc(URL.createObjectURL(fileUrl.originFileObj));
        }
    };

    const handleSubmit = () => {
        const data = form.getFieldsValue();

        const formData = new FormData();
        formData.append('documentId', data.documentId);
        [frontImage.file.originFileObj, backImage.file.originFileObj, selfieImage.file.originFileObj].forEach(
            (item) => {
                formData.append('img', item);
            },
        );
        mutation.mutate(formData);
    };
    const frontImage = Form.useWatch('frontImage', form);
    const backImage = Form.useWatch('backImage', form);
    const selfieImage = Form.useWatch('selfieImage', form);

    return (
        <div className="border-account-div">
            <h5 className="mb-3">CẬP NHẬT KYC</h5>
            <Form form={form} layout="vertical" className="d-flex flex-column gap-3">
                <Form.Item
                    label={<b>Số căn cước công dân</b>}
                    name="documentId"
                    rules={[{ required: true, message: 'Vui lòng nhập số căn cước công dân' }]}
                >
                    <Input
                        placeholder="Nhập số căn cước công dân"
                        name="documentId"
                        disabled={again}
                        onChange={(e) => form.setFieldsValue({ documentId: justNumbers(e.target.value) })}
                    />
                </Form.Item>

                <div className="img-div">
                    <Form.Item
                        label={<b>Ảnh căn cước công dân mặt trước</b>}
                        name="frontImage"
                        rules={[{ required: true, message: 'Vui lòng chọn ảnh căn cước công dân mặt trước' }]}
                    >
                        {again ? (
                            // <p>aa</p>
                            <div className="img-div-2">
                                <div className="img">
                                    <img src={`${API_CONFIG.KYC_URL}/${frontImage}`} alt="" className="img-size" />
                                </div>
                            </div>
                        ) : (
                            <Upload onChange={(info) => handleChange(info, 'frontImage')} showUploadList={false}>
                                <div className="img-div-2 pointer">
                                    <div className="img select">
                                        {frontBase ? (
                                            <img src={frontBase} alt="" className="img-size" />
                                        ) : (
                                            <img src={images.avatar} alt="" />
                                        )}
                                    </div>
                                    <p>Chọn ảnh</p>
                                </div>
                            </Upload>
                        )}
                    </Form.Item>
                </div>

                <div className="img-div">
                    <Form.Item
                        label={<b>Ảnh căn cước công dân mặt sau</b>}
                        name="backImage"
                        rules={[{ required: true, message: 'Vui lòng chọn ảnh căn cước công dân mặt sau' }]}
                    >
                        {again ? (
                            // <p>aa</p>
                            <div className="img-div-2">
                                <div className="img">
                                    <img src={`${API_CONFIG.KYC_URL}/${backImage}`} alt="" className="img-size" />
                                </div>
                            </div>
                        ) : (
                            <Upload onChange={(info) => handleChange(info, 'backImage')} showUploadList={false}>
                                <div className="img-div-2 pointer">
                                    <div className="img select">
                                        {backside ? (
                                            <img src={backside} alt="" className="img-size" />
                                        ) : (
                                            <img src={images.avatar} alt="" />
                                        )}
                                    </div>
                                    <p>Chọn ảnh</p>
                                </div>
                            </Upload>
                        )}
                    </Form.Item>
                </div>

                <div className="img-div">
                    <Form.Item
                        label={<b>Ảnh KYC</b>}
                        name="selfieImage"
                        rules={[{ required: true, message: 'Vui lòng chọn ảnh KYC' }]}
                    >
                        {again ? (
                            // <p>aa</p>
                            <div className="img-div-2">
                                <div className="img">
                                    <img src={`${API_CONFIG.KYC_URL}/${selfieImage}`} alt="" className="img-size" />
                                </div>
                            </div>
                        ) : (
                            <Upload onChange={(info) => handleChange(info, 'selfieImage')} showUploadList={false}>
                                <div className="img-div-2 pointer">
                                    <div className="img select">
                                        {kyc ? (
                                            <img src={kyc} alt="" className="img-size" />
                                        ) : (
                                            <img src={images.avatar} alt="" />
                                        )}
                                    </div>
                                    <p>Chọn ảnh</p>
                                </div>
                            </Upload>
                        )}
                    </Form.Item>
                </div>
                <Form.Item>
                    <Button
                        htmlType="submit"
                        className={`button-update ${profile.block === 1 ? 'block' : ''}`}
                        onClick={() => profile.block !== 1 && (again ? handleAgain() : handleSubmit())}
                        style={{ width: 'fit-content' }}
                    >
                        {again ? <b>Cập nhật lại</b> : <b>Cập nhật</b>}
                    </Button>
                </Form.Item>
            </Form>
        </div>
    );
};

export default IdForm;
