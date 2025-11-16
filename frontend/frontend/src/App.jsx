import { useEffect, useRef, useState } from "react";

export default function App() {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [log, setLog] = useState("Click start to begin.");
  const [running, setRunning] = useState(false);
  const intervalRef = useRef(null);

  const speak = (text) => {
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "en-US";
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(u);
  };

  async function startCamera() {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
      });
      videoRef.current.srcObject = stream;
      await videoRef.current.play();
    } catch (err) {
      alert("Camera permission denied!");
    }
  }

  const startDetection = async () => {
    setRunning(true);
    speak("Detection started");

    await startCamera();

    intervalRef.current = setInterval(captureAndSend, 1500);
  };

  const stopDetection = () => {
    setRunning(false);
    clearInterval(intervalRef.current);
    speak("Detection stopped");
    setLog("Detection stopped.");
  };

  const captureAndSend = async () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    const ctx = canvas.getContext("2d");
    ctx.drawImage(video, 0, 0);

    canvas.toBlob(async (blob) => {
      const fd = new FormData();
      fd.append("frame", blob, "frame.jpg");

      const res = await fetch("http://localhost:5000/analyze", {
        method: "POST",
        body: fd,
      });

      const data = await res.json();
      if (data.ok) {
        setLog(data.text);
        speak(data.text);
      }
    }, "image/jpeg", 0.7);
  };

  return (
    <div className="min-h-screen p-10 bg-slate-900 text-white flex flex-col items-center">
      <h1 className="text-3xl font-bold mb-5 text-sky-400">AI Navigation Assistant</h1>

      {!running ? (
        <button
          onClick={startDetection}
          className="px-6 py-3 bg-sky-500 text-black rounded-lg font-bold mb-5"
        >
          Start Detection
        </button>
      ) : (
        <button
          onClick={stopDetection}
          className="px-6 py-3 bg-red-500 text-white rounded-lg font-bold mb-5"
        >
          Stop Detection
        </button>
      )}

      <video
        ref={videoRef}
        className="rounded-lg shadow-lg w-[60%] border border-sky-500"
        autoPlay
        muted
      />

      <canvas ref={canvasRef} className="hidden"></canvas>

      <div className="mt-6 bg-slate-800 p-4 rounded-lg w-[60%] text-center">
        <h2 className="text-sky-300 font-semibold">Guidance</h2>
        <p className="text-xl mt-2">{log}</p>
      </div>
    </div>
  );
}
