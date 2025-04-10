import React, { useRef, useState } from 'react';
import images from '~/assets/images';

const IdForm = () => {
    const inputFront = useRef(null);
    const inputBackside = useRef(null);
    const inputKyc = useRef(null);
    const [frontBase, setFrontBase] = useState();
    const [backside, setBackside] = useState();
    const [kyc, setKyc] = useState();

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
    };

    const handleBackside = (e) => {
        setBackside(URL.createObjectURL(e.target.files[0]));
    };

    const handleKyc = (e) => {
        setKyc(URL.createObjectURL(e.target.files[0]));
    };

    return (
        <div className="border-account-div">
            <h5 className="mb-3 text-decoration-underline">CẬP NHẬT KYC</h5>
            <div className="d-flex flex-column gap-3">
                <div className="input-item-column">
                    <label htmlFor="cccd">Số căn cước công dân <span style={{ color: 'red' }}>*</span></label>
                    <input type="text" id="cccd" placeholder="Nhập số căn cước công dân" className="input-decor" />
                </div>

                <div className="img-div">
                    <b>Ảnh căn cước công dân mặt trước <span style={{ color: 'red' }}>*</span></b>
                    <div className="img-div-2" onClick={handleFileFront}>
                        <div className="img">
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
                </div>

                <div className="img-div">
                    <b>Ảnh căn cước công dân mặt sau <span style={{ color: 'red' }}>*</span></b>
                    <div className="img-div-2" onClick={handleFileBackside}>
                        <div className="img">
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
                </div>

                <div className="img-div">
                    <b>Ảnh KYC <span style={{ color: 'red' }}>*</span></b>
                    <div className="img-div-2" onClick={handleFileKyc}>
                        <div className="img">
                            {kyc ? <img src={kyc} alt="" className="img-size" /> : <img src={images.avatar} alt="" />}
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
                </div>

                <div className="button-update" style={{ width: 'fit-content' }}>
                    <b>Cập nhật</b>
                </div>
            </div>
        </div>
    );
};

export default IdForm;
