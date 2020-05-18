import React, {useEffect, useState} from "react";
import moment from 'moment';

function Clock() {
  const [time, setTime] = useState(moment().startOf("day"));

  useEffect(() => {
    let timerId = setInterval(
      () => {
        const updatedTime = time.clone().add(1, 'second');
        setTime(updatedTime);
      },
      1000
    );

    return function cleanup() {
      clearInterval(timerId);
    };
  }, [time]);

  return (
    <div>{time.format('HH:mm:ss')}</div>
  )
}

export default Clock;