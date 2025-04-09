export const numberWithDots = (amount) => {
    return new Intl.NumberFormat('vi-VN').format(amount);
};
