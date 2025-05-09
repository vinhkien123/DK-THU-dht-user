import React from 'react';
import { infoConfig } from '~/configs/infoConfig';

const ContactInfo = () => {
    return (
        <div className="contact-info gap-5 motion">
            {/* <div>
                <h5>THÔNG TIN LIÊN HỆ</h5>
                <div className="green-bar"></div>
                <div>
                    <p></p>
                </div>
            </div> */}
            <div>
                <div>
                    <h5>THỜI GIAN LÀM VIỆC</h5>
                    <div className="green-bar"></div>
                    <div className="mt-3">
                        <p>
                            {infoConfig.openingTime} {infoConfig.openingWeek}
                        </p>
                    </div>
                </div>
                <div className='mt-5'>
                    <h5>ĐỊA CHỈ CỬA HÀNG</h5>
                    <div className="green-bar"></div>
                    <div className="mt-3">
                        <p>VP Hà Nội: {infoConfig.officeHN}</p>
                        <p>VP Hồ Chí Minh: {infoConfig.officeHCM}</p>
                    </div>
                </div>
            </div>
            <div style={{flex: 1}}>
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
