export const justLetters = (text) => {
    return text.replace(/[^a-zA-Z\s]/g, '');
}