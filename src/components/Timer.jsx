import { useEffect, useState } from "react";

export default function Timer({ start }) {
  const [timeLeft, setTimeLeft] = useState(30);

  useEffect(() => {
    if (!start) return;

    setTimeLeft(30);

    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [start]);

  return (
    <div>
      <h2>{timeLeft}s</h2>
    </div>
  );
}
