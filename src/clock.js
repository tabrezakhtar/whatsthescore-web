import React, {useEffect, useState} from "react";

function Clock() {
  debugger;
  const [date, setDate] = useState(new Date());

  useEffect(() => {
    let timerId = setInterval(
      () => tick(),
      1000
    );

    return function cleanup() {
      clearInterval(timerId);
    };
  });

  function tick() {
    setDate(new Date());
  }

  return (
    <div>{date.toLocaleTimeString()}</div>
  )
}

export default Clock;