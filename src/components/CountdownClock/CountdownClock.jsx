import dayjs from 'dayjs';
import React, { useEffect, useRef, useState } from 'react';

const CountdownClock = () => {
    const now = dayjs();
    const hours = useRef(23 - now.hour());
    const minutes = useRef(59 - now.minute());
    const seconds = useRef(59 - now.second());

    const [countdown, setCountdown] = useState(hours.current * 60 * 60 + minutes.current * 60 + seconds.current);

    useEffect(() => {
        const timer = setInterval(() => {
            setCountdown((pre) => pre - 1);
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    return (
        <div className="d-flex gap-1 ms-2">
            <b className="time-item">{String(Math.floor(countdown / 3600)).padStart(2, '0')}</b>
            <b className="time-item">{String(Math.floor((countdown % 3600) / 60)).padStart(2, '0')}</b>
            <b className="time-item">{String(countdown % 60).padStart(2, '0')}</b>
        </div>
    );
};

export default CountdownClock;
