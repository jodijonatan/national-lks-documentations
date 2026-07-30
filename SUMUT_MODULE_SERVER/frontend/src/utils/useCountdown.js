import { useEffect, useRef, useState } from "react";

const EXPIRED_STATE = {
  hour: "00",
  minute: "00",
  second: "00",
  isExpired: true,
};

export function useCountdown(dueDate, options) {
  const [time, setTime] = useState(EXPIRED_STATE);

  const timeoutCalled = useRef(false);
  const onTimeoutRef = useRef(options?.onTimeout);

  useEffect(() => {
    onTimeoutRef.current = options?.onTimeout;
  }, [options?.onTimeout]);

  useEffect(() => {
    if (!dueDate) return;

    let target;
    if (typeof dueDate === 'string') {
      const localMatch = dueDate.trim().match(/^(\d{4})-(\d{2})-(\d{2})[ T](\d{2}):(\d{2}):(\d{2})(?:\.\d+)?$/);
      if (localMatch) {
        // This is in Jakarta timezone (UTC+7). Parse by constructing a UTC timestamp and subtracting 7 hours
        const year = parseInt(localMatch[1], 10);
        const monthIdx = parseInt(localMatch[2], 10) - 1;
        const day = parseInt(localMatch[3], 10);
        const hours = parseInt(localMatch[4], 10);
        const minutes = parseInt(localMatch[5], 10);
        const seconds = parseInt(localMatch[6], 10);
        
        const utcTime = Date.UTC(year, monthIdx, day, hours, minutes, seconds);
        target = new Date(utcTime - (7 * 60 * 60 * 1000));
      } else {
        const normalizedDueDate = !dueDate.includes('T') ? dueDate.replace(' ', 'T') : dueDate;
        target = new Date(normalizedDueDate);
      }
    } else {
      target = new Date(dueDate);
    }

    if (Number.isNaN(target.getTime())) {
      throw new Error("Invalid due date");
    }

    timeoutCalled.current = false;

    const update = () => {
      const diff = target.getTime() - Date.now();

      if (diff <= 0) {
        setTime(EXPIRED_STATE);

        if (!timeoutCalled.current) {
          timeoutCalled.current = true;
          onTimeoutRef.current?.();
        }

        return true;
      }

      const totalSeconds = Math.floor(diff / 1000);

      setTime({
        hour: String(Math.floor(totalSeconds / 3600)).padStart(2, "0"),
        minute: String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, "0"),
        second: String(totalSeconds % 60).padStart(2, "0"),
        isExpired: false,
      });

      return false;
    };

    if (update()) {
      return;
    }

    const interval = setInterval(() => {
      if (update()) {
        clearInterval(interval);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [dueDate]);

  return time;
}
