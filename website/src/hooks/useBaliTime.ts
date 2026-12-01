import { useEffect, useState } from 'react';

function formatBaliTime(): string {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Makassar',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).format(new Date());
  } catch {
    return '--:--:--';
  }
}

export function useBaliTime(): string {
  const [time, setTime] = useState<string>(() => formatBaliTime());

  useEffect(() => {
    const id = window.setInterval(() => {
      setTime(formatBaliTime());
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  return time;
}
