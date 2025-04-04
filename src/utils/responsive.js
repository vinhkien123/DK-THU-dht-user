export const responsive = (desk, tab, mod) => {
    return {
        desktop: {
            breakpoint: { max: 3000, min: 1024 },
            items: desk,
            slidesToSlide: desk, // optional, default to 1.
        },
        tablet: {
            breakpoint: { max: 1024, min: 768 },
            items: tab,
            slidesToSlide: tab, // optional, default to 1.
        },
        mobile: {
            breakpoint: { max: 767, min: 464 },
            items: mod,
            slidesToSlide: mod, // optional, default to 1.
        },
    };
};
