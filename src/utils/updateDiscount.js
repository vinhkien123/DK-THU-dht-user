export const updateDiscount = (price1, price2) => {
    // console.log(p);

    return Math.ceil(((price1 - price2) / price1) * 100);
};
