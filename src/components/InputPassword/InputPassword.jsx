import React, { useState } from 'react';
import { LuEye, LuEyeClosed } from 'react-icons/lu';

const InputPassword = ({ placeholder, value, name, onChange, id, className = 'input-decor' }) => {
    const [eye, setEye] = useState(false);

    return (
        <div className="input-password">
            <input
                className={className}
                type={!eye ? 'password' : 'text'}
                value={value}
                name={name}
                placeholder={placeholder}
                onChange={onChange}
                id={id}
            />
            <div className="eye-icon" onClick={() => setEye((pre) => !pre)}>
                {!eye ? (
                    <LuEye size={20} style={{ cursor: 'pointer' }} />
                ) : (
                    <LuEyeClosed style={{ cursor: 'pointer' }} size={20} />
                )}
            </div>
        </div>
    );
};

export default InputPassword;
