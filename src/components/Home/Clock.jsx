import React, { useState, useEffect } from 'react';

function Clock() {
  const [time, setTime] = useState(new Date().toLocaleTimeString());

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date().toLocaleTimeString());
    }, 1000);

    // Cleanup on unmount
    return () => clearInterval(interval);
  }, []);

  return <h1 className=''>{time}</h1>;
}
export default Clock;