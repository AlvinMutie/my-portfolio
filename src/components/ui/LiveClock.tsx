"use client";

import { useEffect, useState } from "react";

export default function LiveClock({ timezone = "Africa/Nairobi" }: { timezone?: string }) {
  const [time, setTime] = useState<string>("--:--:--");

  useEffect(() => {
    const tick = () => {
      try {
        setTime(
          new Intl.DateTimeFormat("en-GB", {
            timeZone: timezone,
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hour12: false,
          }).format(new Date())
        );
      } catch {
        setTime(new Date().toTimeString().slice(0, 8));
      }
    };
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [timezone]);

  return <span className="font-mono tabular-nums">{time} EAT</span>;
}
