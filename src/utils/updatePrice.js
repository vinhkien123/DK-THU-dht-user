export const updatePrice = (price, discount) => {
    return price - (discount ? (discount / 100) * price : 0);
};
