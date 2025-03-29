import React from 'react';

const InputForm = ({ label, placeholder, className, type }) => {
    return (
        <div className={`input-grid-div ${className}`}>
            {label.map((item, index) => (
                <div className="input-item-column" key={index}>
                    <label htmlFor={`input-${item}`}>{item}</label>
                    <input type={type[index]} id={`input-${item}`} placeholder={placeholder[index]} className="input-decor" />
                </div>
            ))}
        </div>
    );
};

export default InputForm;
