export const calculatePrice = (price, number, discount) => {
    return price * number - discount ? (discount / 100) * price : 0;
};
