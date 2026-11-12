import { useEffect, useState } from 'react';

// Current time in Bandung (WIB), refreshed every second.
export function useLocalTime() {
  const [time, setTime] = useState(() => new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return time.toLocaleTimeString('en-US', {
    timeZone: 'Asia/Jakarta',
    hour12: true,
    hour: 'numeric',
    minute: '2-digit',
  });
}
