import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import snippets from "../codeSnippent.json";
import Timer from './Timer';
import { Chart, ArcElement, BarElement, CategoryScale, LinearScale } from "chart.js";
import { Pie, Bar } from "react-chartjs-2";

Chart.register(ArcElement, BarElement, CategoryScale, LinearScale);

export default function Typer() {
  const { state } = useLocation();
  const language = state?.language || "javascript";

  const [text, setText] = useState("");
  const [typed, setTyped] = useState("");
  const [index, setIndex] = useState(0);
  const [started, setStarted] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [timeLeft, setTimeLeft] = useState(60);

  const [stats, setStats] = useState({ wpm: 0, accuracy: 0 });

  /* Load snippet once */
  useEffect(() => {
    const list = snippets[language];
    const random = Math.floor(Math.random() * list.length);
    setText(list[random]);
    setTyped("");
    setIndex(0);
    setStarted(false);
    setCompleted(false);
    setTimeLeft(60);
  }, [language]);

  /* Handle typing */
  useEffect(() => {
    function handleKeyDown(e) {
      if (!text || completed) return;

      if (!started) setStarted(true);

      if (e.key === "Backspace") {
        if (index === 0) return;
        setTyped((prev) => prev.slice(0, -1));
        setIndex((i) => i - 1);
        return;
      }

      if (e.key.length !== 1) return;

      setTyped((prev) => prev + e.key);
      setIndex((i) => i + 1);
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [text, index, started, completed]);

  /* Detect completion */
  useEffect(() => {
    if (text && typed.length >= text.length) {
      setCompleted(true);
      setStarted(false);

      // Calculate stats
      const correctChars = typed
        .split("")
        .filter((char, i) => char === text[i]).length;
      const totalTyped = typed.length;
      const timeMinutes = (60 - timeLeft) / 60 || 1 / 60;

      const wpm = Math.round(correctChars / 5 / timeMinutes);
      const accuracy = Math.round((correctChars / totalTyped) * 100);

      setStats({ wpm, accuracy });
    }
  }, [typed, text, timeLeft]);

  /* Timer update */
  useEffect(() => {
    if (!started || completed) return;

    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          setCompleted(true);
          setStarted(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [started, completed]);

  /* Restart function */
  function restart() {
    const list = snippets[language];
    const random = Math.floor(Math.random() * list.length);
    setText(list[random]);
    setTyped("");
    setIndex(0);
    setStarted(false);
    setCompleted(false);
    setTimeLeft(60);
    setStats({ wpm: 0, accuracy: 0 });
  }

  return (
    <div className="min-h-screen bg-[#0e0e0e] text-zinc-200 flex flex-col items-center justify-center px-6">
      {/* Top Bar */}
      <div className="w-full max-w-4xl flex justify-between items-center mb-8 text-sm text-zinc-500">
        <span>{language}</span>
        <Timer start={started} />
      </div>

      {/* Typing Area */}
      {!completed ? (
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="max-w-4xl text-xl leading-relaxed font-mono"
        >
          {text.split("").map((char, i) => {
            let color = "text-zinc-500";

            if (i < typed.length) {
              color = typed[i] === char ? "text-zinc-200" : "text-red-400";
            }

            return (
              <span key={i} className={color}>
                {i === index && (
                  <motion.span
                    layoutId="caret"
                    className="inline-block w-[2px] h-6 bg-yellow-400 mr-[-2px]"
                  />
                )}
                {char}
              </span>
            );
          })}
        </motion.div>
      ) : (
        /* Stats Modal */
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="bg-zinc-900 p-8 rounded-xl shadow-xl max-w-md w-full text-center"
        >
          <h2 className="text-2xl font-semibold mb-4">Your Stats</h2>
          <p className="mb-2">WPM: {stats.wpm}</p>
          <p className="mb-4">Accuracy: {stats.accuracy}%</p>

          <div className="mb-4">
            <Pie
              data={{
                labels: ["Correct", "Incorrect"],
                datasets: [
                  {
                    data: [
                      Math.round((typed.split("").filter((c, i) => c === text[i]).length / typed.length) * 100),
                      Math.round((typed.split("").filter((c, i) => c !== text[i]).length / typed.length) * 100)
                    ],
                    backgroundColor: ["#facc15", "#ef4444"]
                  }
                ]
              }}
            />
          </div>

          <button
            onClick={restart}
            className="mt-4 px-6 py-2 bg-yellow-400 text-zinc-900 rounded-md hover:bg-yellow-300 transition"
          >
            Restart
          </button>
        </motion.div>
      )}
    </div>
  );
}