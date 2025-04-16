import { useMutation, useQueryClient } from '@tanstack/react-query';
import React, { useEffect, useRef, useState } from 'react';
import Swal from 'sweetalert2';
import images from '~/assets/images';
import { API_CONFIG } from '~/configs/apiConfig';
import { useProfile } from '~/hooks/useProfile';
import { updateKYCInfo } from '~/services/UserServices';
import { justNumbers } from '~/utils/justNumbers';
import { showToast } from '~/utils/showToast';

const IdForm = () => {
    const inputFront = useRef(null);
    const inputBackside = useRef(null);
    const inputKyc = useRef(null);
    const [documentId, setDocumentId] = useState('');
    const [frontBase, setFrontBase] = useState();
    const [frontImage, setFrontImage] = useState();
    const [backside, setBackside] = useState();
    const [backImage, setBackImage] = useState();
    const [kyc, setKyc] = useState();
    const [selfieImage, setSelfieImage] = useState();
    const { data: profile } = useProfile();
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
                setDocumentId(kycProfile.documentId);
                setFrontImage(kycProfile.frontImage);
                setBackImage(kycProfile.backImage);
                setSelfieImage(kycProfile.selfieImage);
            } else {
                setDocumentId('');
                setFrontImage();
                setBackImage();
                setSelfieImage();
                setFrontBase();
                setBackside();
                setKyc();
            }
        }
    }, [again, profile]);

    const handleFileFront = () => {
        inputFront.current.click();
    };

    const handleFileBackside = () => {
        inputBackside.current.click();
    };

    const handleFileKyc = () => {
        inputKyc.current.click();
    };

    const handleFront = (e) => {
        setFrontBase(URL.createObjectURL(e.target.files[0]));
        setFrontImage(e.target.files[0]);
    };

    const handleBackside = (e) => {
        setBackside(URL.createObjectURL(e.target.files[0]));
        setBackImage(e.target.files[0]);
    };

    const handleKyc = (e) => {
        setKyc(URL.createObjectURL(e.target.files[0]));
        setSelfieImage(e.target.files[0]);
    };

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
        }).then((result) => {
            if (result.isConfirmed) {
                setAgain(false);
            }
        });
    };

    const handleSubmit = () => {
        if (documentId === '' || !frontImage || !backImage || !selfieImage) {
            showToast('Nhập đầy đủ thông tin', 'error');
        } else {
            const formData = new FormData();

            formData.append('documentId', documentId);
            [frontImage, backImage, selfieImage].forEach((item) => {
                formData.append('img', item);
            });
            // if (profile?.kyc) {
            //     // const result = alert('Bạn có chắc muốn thay đổi thông tin KYC?');
            //     // if (result.isConfirmed) {
            //     //     mutation.mutate(formData);
            //     // }
            //     Swal.fire({
            //         title: 'Bạn có chắc muốn thay đổi thông tin KYC?',
            //         showDenyButton: true,
            //         confirmButtonText: 'Đồng ý',
            //         denyButtonText: `Đóng`,
            //     }).then((result) => {
            //         if (result.isConfirmed) {
            //             mutation.mutate(formData);
            //         } else if (result.isDenied) {
            //             setAgain(true);
            //         }
            //     });
            // } else {
            //     mutation.mutate(formData);
            // }
            mutation.mutate(formData);
        }
    };
    console.log(frontImage, backImage, selfieImage);

    return (
        <div className="border-account-div">
            <h5 className="mb-3 text-decoration-underline">CẬP NHẬT KYC</h5>
            <div className="d-flex flex-column gap-3">
                <div className="input-item-column">
                    <label htmlFor="cccd">
                        Số căn cước công dân <span style={{ color: 'red' }}>*</span>
                    </label>
                    <input
                        type="text"
                        id="cccd"
                        placeholder="Nhập số căn cước công dân"
                        className="input-decor"
                        value={documentId}
                        onChange={(e) => setDocumentId(justNumbers(e.target.value))}
                        disabled={again}
                    />
                </div>

                <div className="img-div">
                    <b>
                        Ảnh căn cước công dân mặt trước <span style={{ color: 'red' }}>*</span>
                    </b>
                    {again ? (
                        <div className="img-div-2">
                            <div className="img">
                                <img src={`${API_CONFIG.KYC_URL}/${frontImage}`} alt="" className="img-size" />
                            </div>
                        </div>
                    ) : (
                        <div className="img-div-2 pointer" onClick={handleFileFront}>
                            <div className="img select">
                                {frontBase ? (
                                    <img src={frontBase} alt="" className="img-size" />
                                ) : (
                                    <img src={images.avatar} alt="" />
                                )}
                            </div>
                            <p>Chọn ảnh</p>
                            <input
                                ref={inputFront}
                                type="file"
                                id="myFile"
                                name="filename"
                                style={{ display: 'none' }}
                                onChange={handleFront}
                            />
                        </div>
                    )}
                </div>

                <div className="img-div">
                    <b>
                        Ảnh căn cước công dân mặt sau <span style={{ color: 'red' }}>*</span>
                    </b>
                    {again ? (
                        <div className="img-div-2">
                            <div className="img">
                                <img src={`${API_CONFIG.KYC_URL}/${backImage}`} alt="" className="img-size" />
                            </div>
                        </div>
                    ) : (
                        <div className="img-div-2 pointer" onClick={handleFileBackside}>
                            <div className="img select">
                                {backside ? (
                                    <img src={backside} alt="" className="img-size" />
                                ) : (
                                    <img src={images.avatar} alt="" />
                                )}
                            </div>
                            <p>Chọn ảnh</p>
                            <input
                                ref={inputBackside}
                                type="file"
                                id="myFile"
                                name="filename"
                                style={{ display: 'none' }}
                                onChange={handleBackside}
                            />
                        </div>
                    )}
                </div>

                <div className="img-div">
                    <b>
                        Ảnh KYC <span style={{ color: 'red' }}>*</span>
                    </b>
                    {again ? (
                        <div className="img-div-2">
                            <div className="img">
                                <img src={`${API_CONFIG.KYC_URL}/${selfieImage}`} alt="" className="img-size" />
                            </div>
                        </div>
                    ) : (
                        <div className="img-div-2" onClick={handleFileKyc}>
                            <div className="img select">
                                {kyc ? (
                                    <img src={kyc} alt="" className="img-size" />
                                ) : (
                                    <img src={images.avatar} alt="" />
                                )}
                            </div>
                            <p>Chọn ảnh</p>
                            <input
                                ref={inputKyc}
                                type="file"
                                id="myFile"
                                name="filename"
                                style={{ display: 'none' }}
                                onChange={handleKyc}
                            />
                        </div>
                    )}
                </div>

                <div
                    className="button-update"
                    style={{ width: 'fit-content' }}
                    onClick={() => (again ? handleAgain() : handleSubmit())}
                >
                    {again ? <b>Cập nhật lại</b> : <b>Cập nhật</b>}
                </div>
            </div>
        </div>
    );
};

export default IdForm;
