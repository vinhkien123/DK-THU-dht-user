export const nameBank = (text) => {
    return text.replace(/[^a-zA-Z\s]/g, '').toUpperCase();
};
