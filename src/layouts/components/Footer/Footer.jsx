import React from 'react';
import { FaFacebookF, FaPhoneSquareAlt, FaYoutube } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import images from '~/assets/images';

const Footer = () => {
    return (
        <div className="footer-div">
            <div className="footer-in grid wide">
                <div className="d-flex flex-column gap-2">
                    <h5>Tổng đài hỗ trợ</h5>
                    <div className="d-flex align-items-center">
                        <FaPhoneSquareAlt color="var(--button-color)" size={18} />
                        <b>Phía Bắc: 0815.866 966</b>
                    </div>
                    <b>Mua hàng:</b>
                    <div>
                        <b>Địa chỉ: </b> <span>TT3-19 KĐT mới Đại Kim, P. Đại Kim, Q.Hoàng Mai, Hà Nội</span>
                    </div>
                    <div>
                        <b>Email: </b>
                        <span>lienhesaki@gmail.com</span>
                    </div>
                </div>
                <div className="d-flex flex-column gap-2">
                    <h5>Hỗ trợ khách hàng</h5>
                    <Link to="" className="link-no-underline">
                        <p>Chính sách quy định</p>
                    </Link>
                    <Link to="" className="link-no-underline">
                        <p>Chính sách bảo mật</p>
                    </Link>
                    <Link to="" className="link-no-underline">
                        <p>Chính sách giao hàng</p>
                    </Link>
                    <Link to="" className="link-no-underline">
                        <p>Chính sách bảo hành</p>
                    </Link>
                    <Link to="" className="link-no-underline">
                        <p>Chính sách đổi trả hàng</p>
                    </Link>
                    <Link to="/warranty-center" className="link-no-underline">
                        <p>Trung tâm Bảo hành</p>
                    </Link>
                    <Link to="" className="link-no-underline">
                        <p>Hướng dẫn đặt hàng</p>
                    </Link>
                    <Link to="" className="link-no-underline">
                        <p>Thanh toán & giao hàng</p>
                    </Link>
                    <Link to="/installment-consultation" className="link-no-underline">
                        <p>Tư vấn trả góp</p>
                    </Link>
                </div>
                <div className="d-flex flex-column gap-2">
                    <h5>Quản lý tài khoản</h5>
                    <Link to="" className="link-no-underline">
                        <p>Thay đổi thông tin</p>
                    </Link>
                    <Link to="" className="link-no-underline">
                        <p>Lấy lại mật khẩu</p>
                    </Link>
                    <Link to="" className="link-no-underline">
                        <p>Lịch sử mua hàng</p>
                    </Link>
                    <Link to="" className="link-no-underline">
                        <p>Quản lý giỏ hàng</p>
                    </Link>
                    <Link to="" className="link-no-underline">
                        <p>Chương trình tiếp thị liên kết</p>
                    </Link>
                </div>
                <div className="d-flex flex-column gap-2">
                    <h5>Về Sakimart</h5>
                    <Link to="" className="link-no-underline">
                        <p>Giới thiệu về Sakimart</p>
                    </Link>
                    <Link to="" className="link-no-underline">
                        <p>Liên hệ</p>
                    </Link>
                    <div>
                        <img src={images.noti} style={{ height: '50px', width: 'auto' }} alt="" />
                    </div>
                </div>
                <div className="d-flex flex-column gap-2">
                    <h5>Kết nối với chúng tôi</h5>
                    <div className="button-div">
                        <div className="button-footer face">
                            <FaFacebookF color="white" size={20} />
                        </div>
                        <div className="button-footer tube">
                            <FaYoutube color="white" size={20} />
                        </div>
                    </div>
                    <h5>Website cùng tập đoàn:</h5>
                    <p className="text-red">Cam kết 100% hàng chính hãng - Không bán hàng giả - Hàng kém chất lượng</p>
                    <p className="text-red big">Giá bán tại kho tốt nhất thị trường</p>
                </div>
            </div>
            <hr />
            <div className="footer-center grid wide">
                <div>
                    <p>CÔNG TY CỔ PHẦN TẬP ĐOÀN SAKI</p>
                    <p>Trên 16 năm Uy tín cung cấp Dịch vụ Bán hàng & Thu tiền tại nhà toàn quốc</p>
                </div>
                <div className="pay">
                    <p>Chấp nhận thanh toán</p>
                    <div className="d-flex gap-1">
                        <div>
                            <img src={images.visa} alt="" />
                        </div>
                        <div>
                            <img src={images.master} alt="" />
                        </div>
                        <div>
                            <img src={images.banking} alt="" />
                        </div>
                        <div>
                            <img src={images.cash} alt="" />
                        </div>
                    </div>
                </div>
            </div>
            <div className="footer-3">
                <div className="grid wide">
                    <p>
                        © 2022 - Bản quyền thuộc về Công ty CP Tập đoàn SAKI | Mã số DN: 0317513025 do Sở KH và Đầu tư
                        TP. HCM cấp
                    </p>
                    <p>Trụ sở chính: 34 Đường 45, Phường 06, Quận 4, Thành phố Hồ Chí Minh, Việt Nam</p>
                </div>
            </div>
        </div>
    );
};

export default Footer;
