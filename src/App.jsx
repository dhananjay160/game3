import { useEffect, useState } from "react";

const COLORS = ["#3498db", "#e74c3c", "#2ecc71", "#f1c40f"]; // Blue, Red, Green, Yellow
const SHAPES = ["Circle", "Square", "Triangle", "Star"];

export default function ColorShapeGame() {
  const [current, setCurrent] = useState({ color: "", shape: "" });
  const [score, setScore] = useState(0);
  const [message, setMessage] = useState("");
  const [clicked, setClicked] = useState(null);

  const generateRound = () => {
    const color = COLORS[Math.floor(Math.random() * COLORS.length)];
    const shape = SHAPES[Math.floor(Math.random() * SHAPES.length)];
    setCurrent({ color, shape });
    setMessage("");
    setClicked(null);
  };

  useEffect(() => {
    generateRound();
  }, []);

  const handleAnswer = (option) => {
    const correct = `${current.color}-${current.shape}`;
    if (option === correct) {
      setScore((s) => s + 1);
      setMessage("✅ Correct!");
      setClicked("correct");
    } else {
      setMessage("❌ Try Again!");
      setClicked("wrong");
    }
    setTimeout(generateRound, 1000);
  };

  // Create options visually
  const options = [];
  while (options.length < 4) {
    const color = COLORS[Math.floor(Math.random() * COLORS.length)];
    const shape = SHAPES[Math.floor(Math.random() * SHAPES.length)];
    const opt = `${color}-${shape}`;
    if (!options.includes(opt)) options.push(opt);
  }

  // Ensure correct option included
  const correctOption = `${current.color}-${current.shape}`;
  if (!options.includes(correctOption)) {
    options[Math.floor(Math.random() * 4)] = correctOption;
  }

  // Function to render shape
  const renderShape = (color, shape, size = 60) => {
    switch (shape) {
      case "Circle":
        return <div className={`rounded-full`} style={{ width: size, height: size, backgroundColor: color }}></div>;
      case "Square":
        return <div style={{ width: size, height: size, backgroundColor: color }}></div>;
      case "Triangle":
        return (
          <div
            style={{
              width: 0,
              height: 0,
              borderLeft: `${size / 2}px solid transparent`,
              borderRight: `${size / 2}px solid transparent`,
              borderBottom: `${size}px solid ${color}`,
            }}
          ></div>
        );
      case "Star":
        return (
          <div
            className="relative w-0 h-0"
            style={{
              width: size,
              height: size,
              clipPath:
                "polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)",
              backgroundColor: color,
            }}
          ></div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-200 via-pink-100 to-yellow-200 flex flex-col items-center p-4">
      <h1 className="text-5xl font-extrabold mt-4 text-gray-800 drop-shadow-lg animate-pulse">
        🎨 Color & Shape Match
      </h1>

      <p className="mt-6 text-2xl md:text-3xl text-gray-800 font-semibold">
        Select the correct shape:
      </p>

      {/* Current Shape Display */}
      <div className="mt-5">
        {renderShape(current.color, current.shape, 80)}
      </div>

      {/* Options */}
      <div className="mt-8 flex flex-wrap gap-6 justify-center">
        {options.map((opt, idx) => {
          const [color, shape] = opt.split("-");
          return (
            <button
              key={idx}
              onClick={() => handleAnswer(opt)}
              className={`p-2 rounded-lg transform transition-transform duration-300 ${
                clicked === "correct" && opt === correctOption ? "scale-125 shadow-xl" : ""
              } ${clicked === "wrong" && opt !== correctOption ? "animate-shake" : ""}`}
            >
              {renderShape(color, shape, 60)}
            </button>
          );
        })}
      </div>

      <p className="mt-6 text-2xl font-semibold text-gray-800">{message}</p>
      <p className="mt-2 text-xl text-gray-800">Score: {score}</p>

      <button
        onClick={() => { setScore(0); generateRound(); }}
        className="mt-6 px-6 py-3 rounded-lg bg-gray-500 text-white hover:bg-gray-600 shadow-lg transition duration-300 transform hover:scale-105"
      >
        Restart
      </button>
    </div>
  );
}
