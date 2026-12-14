import React, {useEffect, useState} from "react";
import Typography from '@mui/material/Typography';

function Clock({startTime, saveTime, run}) {
  const [time, setTime] = useState(startTime);

  useEffect(() => {
    let timerId = 0;

    if (run) {
      timerId = setInterval(
        () => {
          const updatedTime = time.clone().add(1, 'second');
          setTime(updatedTime);
          saveTime(updatedTime);
        },
        1000
      );
    }

    return function cleanup() {
      clearInterval(timerId);
    };
  });

  return (
    <Typography align="center" variant="h6">{time.format('HH:mm:ss')}</Typography>
  )
}

export default Clock;