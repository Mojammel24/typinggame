import { useState } from "react";
import { useNavigate } from "react-router-dom";

const languages = [
  { id: "javascript", label: "JavaScript" },
  { id: "python", label: "Python" },
  { id: "cpp", label: "C++" },
  { id: "java", label: "Java" },
  { id: "html", label: "HTML" },
  { id: "css", label: "CSS" },
];

export default function Home() {
  const [language, setLanguage] = useState("javascript");
  const navigate = useNavigate();

  const handleStart = () => {
    navigate("/typer", { state: { language } });
  };

  return (
    <div className="min-h-screen bg-[#0e0e0e] text-zinc-200 flex items-center justify-center">
      <div className="w-full max-w-lg px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-semibold tracking-tight">
            code<span className="text-zinc-500">type</span>
          </h1>
          <p className="mt-3 text-sm text-zinc-500">
            practice typing real code
          </p>
        </div>

        {/* Language Selector */}
        <div className="mb-10">
          <p className="text-xs uppercase tracking-widest text-zinc-500 mb-4">
            language
          </p>

          <div className="grid grid-cols-3 gap-3">
            {languages.map((lang) => {
              const active = language === lang.id;

              return (
                <button
                  key={lang.id}
                  onClick={() => setLanguage(lang.id)}
                  className={`py-2 rounded-md text-sm transition-all
                    ${
                      active
                        ? "bg-zinc-200 text-zinc-900"
                        : "bg-zinc-900 border border-zinc-800 text-zinc-400 hover:border-zinc-600"
                    }`}
                >
                  {lang.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Start Button */}
        <button
          onClick={handleStart}
          className="w-full py-3 rounded-md bg-yellow-400 text-zinc-900 font-medium
                     hover:bg-yellow-300 transition-colors"
        >
          start test
        </button>
      </div>
    </div>
  );
}
