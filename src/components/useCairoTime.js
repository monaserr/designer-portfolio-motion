import { useEffect, useState } from 'react';

/* Live Africa/Cairo clock (short HH:MM + full HH:MM:SS). */
export default function useCairoTime() {
  const [time, setTime] = useState({ short: '--:--', full: '--:--:--' });

  useEffect(() => {
    const update = () => {
      const now = new Date();
      setTime({
        short: new Intl.DateTimeFormat('en-GB', {
          hour: '2-digit', minute: '2-digit', timeZone: 'Africa/Cairo',
        }).format(now),
        full: new Intl.DateTimeFormat('en-GB', {
          hour: '2-digit', minute: '2-digit', second: '2-digit', timeZone: 'Africa/Cairo',
        }).format(now),
      });
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  return time;
}
