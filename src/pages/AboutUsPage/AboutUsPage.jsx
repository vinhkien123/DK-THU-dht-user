import React from 'react';
import images from '~/assets/images';
import InformationLayout from '~/layouts/InformationLayout/InformationLayout';

const AboutUsPage = () => {
    return (
        <InformationLayout>
            <h5>VỀ CHÚNG TÔI</h5>
            <div className='green-bar'></div>
            <div className="about-us-div mt-4">
                <p className='indent'>
                    DHT tự hào là đơn vị cung cấp nền tảng mua sắm mỹ phẩm, sản phẩm chăm sóc sức khỏe, tiêu dùng chính
                    hãng, 100% nguyên liệu có nguồn gốc rõ ràng và được nghiên cứu kỹ lưỡng an toàn cho làn da: đây là
                    lời hứa và cam kết của DHT. Tất cả các sản phẩm trước khi đưa ra thị trường đều được kiểm nghiệm bởi
                    các chuyên gia giúp người mua có cái nhìn thực tế và trung thực nhất khi lựa chọn sản phẩm phù hợp
                    với mình.{' '}
                </p>
                <p className='indent'>
                    Bạn sẽ không phải băn khoăn về giá cả cũng như chất lượng các sản phẩm, chúng tôi không ngừng nhằm
                    nâng cao chất lượng sản phẩm và dịch vụ để khách hàng có được những trải nghiệm mua sắm tốt nhất,
                    với phương châm mức giá phù hợp. Đến với DHT, khách hàng sẽ là những người đầu tiên có cơ hội được
                    trải nghiệm và sử dụng các sản phẩm làm đẹp một cách riêng biệt và tốt nhất với các thương hiệu được
                    tuyển chọn kỹ lưỡng đem đến những sản phẩm tốt nhất phù hợp cho từng loại da khác nhau theo nhiều
                    cách.{' '}
                </p>
                <div className="d-flex gap-5 item-sign-div align-items-start">
                    <div className="d-flex justify-content-center align-items-center gap-2 flex-column">
                        <div className="sign-about">
                            <img src={images.tamnhin} alt="" />
                        </div>
                        <h5 style={{ whiteSpace: 'nowrap', color: 'var(--blue-primary)' }}>
                            <b>Tầm nhìn</b>
                        </h5>
                    </div>
                    <p>
                        Trở thành công ty phân phối các sản phẩm mỹ phẩm, chăm sóc sức khỏe đứng đầu và uy tín nhất tại
                        Việt Nam. Mở rộng thị trường tìm kiếm những dòng sản phẩm tốt nhất phục vụ ngày một tốt hơn nhu
                        cầu của người Việt.
                    </p>
                </div>
                <div className="d-flex gap-5 item-sign-div align-items-start">
                    <p>
                        DHT chọn cho mình sứ mệnh mang cái đẹp tới cho tất cả những ai yêu cái đẹp và muốn được làm đẹp.
                        Hệ thống có sản phẩm tốt, an toàn cùng hệ thống đại lý toàn quốc mang lại giá trị lâu dài. Hoạt
                        động dựa trên lợi ích và sự tin cậy của các đối tác, khách hàng, một đội ngũ nhân sự xuất sắc,
                        nhiệt huyết, để giữ vững vai trò tiên phong trong hệ thống phân phối các sản phẩm chăm sóc và
                        làm đẹp tại Việt Nam, đóng góp thiết thực cho sự phát triển, hội nhập của nền kinh tế nước nhà.
                    </p>
                    <div className="d-flex justify-content-center align-items-center gap-2 flex-column">
                        <div className="sign-about">
                            <img src={images.sumenh} alt="" />
                        </div>
                        <h5 style={{ whiteSpace: 'nowrap', color: 'var(--blue-primary)' }}>
                            <b>Sứ mệnh</b>
                        </h5>
                    </div>
                </div>
                <div className="d-flex gap-5 item-sign-div align-items-start">
                    <div className="d-flex justify-content-center align-items-center gap-2 flex-column">
                        <div className="sign-about">
                            <img src={images.giatri} alt="" />
                        </div>
                        <h5 style={{ whiteSpace: 'nowrap', color: 'var(--blue-primary)' }}>
                            <b>Giá trị cốt lõi</b>
                        </h5>
                    </div>
                    <p>
                        Chúng tôi mong muốn đem đến cho khách hàng những sản phẩm mới, chất lượng, đáp ứng nhu cầu tiêu
                        dùng và tạo ra sự khác biệt với các dòng sản phẩm truyền thống, DHT luôn tìm tòi và đưa đến cho
                        khách hàng những sản phẩm làm đẹp và chăm sóc có tính năng nổi trội, an toàn, thân thiện với môi
                        trường, đồng thời nâng cao chất lượng dịch vụ ưu việt và độc đáo.
                    </p>
                </div>
                {/* <div className='sign-div'>
                </div> */}
            </div>
        </InformationLayout>
    );
};

export default AboutUsPage;
