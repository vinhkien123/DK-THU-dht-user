import { faMinus, faPlus } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import React from 'react';

const CounterButton = ({ count, onMinus, onPlus }) => {
    console.log(count);
    
    return (
        <div className="counter-div">
            <div className="click" onClick={onMinus}>
                <FontAwesomeIcon icon={faMinus} size="xs" />
            </div>
            <div className="count">
                <input type="text" value={count} style={{ maxWidth: '35px', textAlign: 'center' }} />
            </div>
            <div className="click" onClick={onPlus}>
                <FontAwesomeIcon icon={faPlus} size="xs" />
            </div>
        </div>
    );
};

export default CounterButton;
