import { Button, Form, Input } from 'antd';
import React from 'react';
import { FaFacebookF, FaGlobe, FaPhone, FaPhoneVolume, FaYoutube } from 'react-icons/fa';
import { FaLocationDot } from 'react-icons/fa6';
import { MdEmail } from 'react-icons/md';
import { infoConfig } from '~/configs/infoConfig';
import { SiZalo } from 'react-icons/si';

const ContactInfo = () => {
    const handleLink = (link) => {
        window.open(link, '_blank');
    };

    const handleZalo = () => {
        window.open(`https://zalo.me/${infoConfig.zaloPhone}`, '_blank');
    };

    return (
        <div className="contact-info gap-3 motion">
            {/* <div>
                <h5>THÔNG TIN LIÊN HỆ</h5>
                <div className="green-bar"></div>
                <div>
                    <p></p>
                </div>
            </div> */}
            <div style={{ flex: 1 }}>
                <div>
                    <h5>THỜI GIAN LÀM VIỆC</h5>
                    <div className="green-bar"></div>
                    <div className="mt-3">
                        <p>
                            {infoConfig.openingTime} {infoConfig.openingWeek}
                        </p>
                    </div>
                </div>
                <div className="mt-4">
                    <h5>ĐỊA CHỈ CỬA HÀNG</h5>
                    <div className="green-bar"></div>
                    <div className="mt-3 d-flex flex-column gap-2">
                        <div className="d-flex gap-1 align-items-center">
                            <FaLocationDot size={18} />
                            <p>VP Hà Nội: {infoConfig.officeHN}</p>
                        </div>
                        <div className="d-flex gap-1 align-items-center">
                            <FaLocationDot size={18} />
                            <p>VP Hồ Chí Minh: {infoConfig.officeHCM}</p>
                        </div>
                        <div className="d-flex gap-1 align-items-center">
                            <FaPhoneVolume size={18} />
                            <p>Hotline: {infoConfig.hotline}</p>
                        </div>
                        <div className="d-flex gap-1 align-items-center">
                            <MdEmail size={18} />
                            <p>Email: {infoConfig.email}</p>
                        </div>
                        <div className="d-flex gap-1 align-items-center">
                            <FaGlobe size={18} />
                            <p>Website: {infoConfig.website}</p>
                        </div>
                        <div className="d-flex gap-3 mt-3">
                            <div className="icon-cont" onClick={() => handleLink(infoConfig.facebook)}>
                                <FaFacebookF />
                            </div>
                            <div className="icon-cont" onClick={() => handleZalo()}>
                                <SiZalo size={20} />
                            </div>
                            <div className="icon-cont" onClick={() => handleLink(infoConfig.facebook)}>
                                <FaYoutube />
                            </div>
                        </div>
                    </div>
                </div>
                <div className="mt-4">
                    <h5>LIÊN HỆ VỚI CHÚNG TÔI</h5>
                    <div className="green-bar"></div>
                    <div className="mt-3 d-flex flex-column gap-3">
                        <Form.Item>
                            <Form.Item
                                // name="year"
                                rules={[{ required: true }]}
                                style={{ display: 'inline-block', width: 'calc(50% - 8px)' }}
                            >
                                <Input placeholder="Họ và tên" />
                            </Form.Item>
                            <Form.Item
                                // name="month"
                                rules={[{ required: true }]}
                                style={{ display: 'inline-block', width: 'calc(50% - 8px)', marginLeft: '16px' }}
                            >
                                <Input placeholder="Email" />
                            </Form.Item>
                        </Form.Item>
                        <Form.Item
                            // name="month"
                            rules={[{ required: true }]}
                        >
                            <Input placeholder="Số điện thoại" />
                        </Form.Item>
                        <Form.Item>
                            <Input.TextArea rows="4" cols="50" placeholder="Nội dung" />
                        </Form.Item>
                        <Form.Item>
                            <Button
                                htmlType="submit"
                                className="button-update"
                                style={{ width: 'fit-content' }}
                                // onClick={handleSubmit}
                            >
                                <b>Gửi thông tin</b>
                            </Button>
                        </Form.Item>
                    </div>
                </div>
            </div>
            <div style={{ flex: 1 }}>
                <iframe
                    src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d14901.742400370456!2d105.80580254296251!3d20.975168992295274!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3135ad03bd44cd75%3A0x84498b4c87dfa6b2!2zQ8SDbiAxNCxUVDMgS8SQVCDEkOG6oWkgS2ltIE3hu5tp!5e0!3m2!1svi!2s!4v1746784946816!5m2!1svi!2s"
                    width="100%"
                    height="450"
                    // style="border:0;"
                    allowfullscreen
                    loading="lazy"
                    referrerpolicy="no-referrer-when-downgrade"
                />
            </div>
        </div>
    );
};

export default ContactInfo;
