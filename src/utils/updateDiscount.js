export const updateDiscount = ({ price1, price2 }) => {
    return ((price1 - price2) / price1) * 100;
};
