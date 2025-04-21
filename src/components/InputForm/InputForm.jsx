import React from 'react';
import InputPassword from '~/components/InputPassword/InputPassword';

const InputForm = ({ label, placeholder, className, type }) => {
    return (
        <div className={`input-grid-div ${className}`}>
            {label.map((item, index) => (
                <div className="input-item-column" key={index}>
                    <label htmlFor={`input-${item}`}>{item}</label>
                    {type[index] === 'password' ? (
                        <div style={{ backgroundColor: 'black' }}>
                            <InputPassword
                                // type={type[index]}
                                id={`input-${item}`}
                                placeholder={placeholder[index]}
                            />
                        </div>
                    ) : (
                        <input
                            type={type[index]}
                            id={`input-${item}`}
                            placeholder={placeholder[index]}
                            className="input-decor"
                        />
                    )}
                </div>
            ))}
        </div>
    );
};

export default InputForm;
