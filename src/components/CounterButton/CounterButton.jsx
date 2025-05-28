import { faMinus, faPlus } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import React from 'react';
import { justNumbers } from '~/utils/justNumbers';

const CounterButton = ({ count, onMinus, onPlus, onCount }) => {
    // console.log(onCount);
    // onCount(count);
    return (
        <div className="counter-div">
            <div className="click left" onClick={onMinus}>
                <FontAwesomeIcon icon={faMinus} size="xs" />
            </div>
            <div className="count">
                <input
                    type="text"
                    value={(count !== '' && count !== '0') ? count : 1}
                    onChange={(e) => onCount(justNumbers(e.target.value))}
                    style={{ maxWidth: '35px', textAlign: 'center' }}
                />
            </div>
            <div className="click right" onClick={onPlus}>
                <FontAwesomeIcon icon={faPlus} size="xs" />
            </div>
        </div>
    );
};

export default CounterButton;
