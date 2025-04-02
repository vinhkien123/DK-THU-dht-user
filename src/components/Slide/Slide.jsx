import React from 'react'
import { Carousel } from 'react-bootstrap'
import img1 from '~/assets/images/My-pham-KL-banner.webp'
import img2 from '~/assets/images/Exosome-banner-trang-chu-sakimart.webp'
import img3 from '~/assets/images/sam-den-han-quoc-banner.webp'



const Slide = () => {
  return (
      <Carousel>
          {[img1, img2, img3].map((img, index) => (
              <Carousel.Item key={index}>
                  <img src={img} alt="" style={{ width: '100%', height: 'auto' }} />
              </Carousel.Item>
          ))}
      </Carousel>
  );
}

export default Slide
