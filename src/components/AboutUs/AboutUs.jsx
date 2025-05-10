import React from 'react';
import { Link } from 'react-router-dom';
import images from '~/assets/images';

const AboutUs = () => {
    return (
        <div className="about-us-div motion">
            <p className='indent'>
                DHT tự hào là đơn vị cung cấp nền tảng mua sắm mỹ phẩm, sản phẩm chăm sóc sức khỏe, tiêu dùng chính
                hãng, 100% nguyên liệu có nguồn gốc rõ ràng và được nghiên cứu kỹ lưỡng an toàn cho làn da: đây là lời
                hứa và cam kết của DHT. Tất cả các sản phẩm trước khi đưa ra thị trường đều được kiểm nghiệm bởi các
                chuyên gia giúp người mua có cái nhìn thực tế và trung thực nhất khi lựa chọn sản phẩm phù hợp với mình.{' '}
            </p>
            <p className='indent'>
                Bạn sẽ không phải băn khoăn về giá cả cũng như chất lượng các sản phẩm, chúng tôi không ngừng nhằm nâng
                cao chất lượng sản phẩm và dịch vụ để khách hàng có được những trải nghiệm mua sắm tốt nhất, với phương
                châm mức giá phù hợp. Đến với DHT, khách hàng sẽ là những người đầu tiên có cơ hội được trải nghiệm và
                sử dụng các sản phẩm làm đẹp một cách riêng biệt và tốt nhất với các thương hiệu được tuyển chọn kỹ
                lưỡng đem đến những sản phẩm tốt nhất phù hợp cho từng loại da khác nhau theo nhiều cách.{' '}
                <Link to={'/about-us'} className="text-decoration-none">
                    Xem thêm...
                </Link>
            </p>
            <div className="sign-div">
                <div className="d-flex justify-content-center align-items-center gap-3 flex-column">
                    <div className="sign-about">
                        <img src={images.tamnhin} alt="" />
                    </div>
                    <h5>Tầm nhìn</h5>
                </div>
                <div className="d-flex justify-content-center align-items-center gap-3 flex-column">
                    <div className="sign-about">
                        <img src={images.sumenh} alt="" />
                    </div>
                    <h5>Sứ mệnh</h5>
                </div>
                <div className="d-flex justify-content-center align-items-center gap-3 flex-column">
                    <div className="sign-about">
                        <img src={images.giatri} alt="" />
                    </div>
                    <h5>Giá trị cốt lõi</h5>
                </div>
            </div>
        </div>
    );
};

export default AboutUs;
