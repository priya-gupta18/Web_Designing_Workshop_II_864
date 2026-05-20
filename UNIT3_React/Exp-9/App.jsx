import React, { useEffect, useState } from "react";
function App() {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  useEffect(() => {
    let timer;
    if (isRunning) {
      timer = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    }
    // Cleanup Function
    return () => {
      clearInterval(timer);
    };
  }, [isRunning]);
  // Start Timer
  const startTimer = () => {
    setIsRunning(true);
  };
  // Stop Timer
  const stopTimer = () => {
    setIsRunning(false);
  };
  // Reset Timer
  const resetTimer = () => {
    setIsRunning(false);
    setSeconds(0);
  };
  return (
    <div style={{
      textAlign: "center",
      marginTop: "100px",
      fontFamily: "Arial"
    }}>
      <h1>React Timer App</h1>
      <h2>{seconds} Seconds</h2>
      <button
        onClick={startTimer}
        style={{
          padding: "10px 20px",
          margin: "10px"
        }}
      >
        Start
      </button>
      <button
        onClick={stopTimer}
        style={{
          padding: "10px 20px",
          margin: "10px"
        }}
      >
        Stop
      </button>
      <button
        onClick={resetTimer}
        style={{
          padding: "10px 20px",
          margin: "10px"
        }}
      >
        Reset
      </button>
    </div>
  );
}
export default App;
How This Works
State Variables
const [seconds, setSeconds] = useState(0);
Stores the timer value.

const [isRunning, setIsRunning] = useState(false);