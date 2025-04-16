export const urlToFile = async (url, filename, mimeType = 'image/png') => {
    console.log(url);
    
    const res = await fetch(url);
    const blob = await res.blob();
    return new File([blob], filename, { type: mimeType });
};
