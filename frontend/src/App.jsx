import { useState } from 'react'
import { Button } from '@components/components/ui/button'
import { speak } from '@utils/voice';

function App() {
  const [call, setcall] = useState(false);
  // const handleStartDetection = () => {
  //   setcall(true);
  //   speak("Live object detection started");
  // };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-slate-100 p-6">
      <h1 className="text-3xl md:text-4xl font-extrabold text-sky-400 drop-shadow-md text-center mb-8">
        HELLO AND WELCOME TO THE LIVE OBJECT DETECTION
      </h1>

      <Button
        disabled={false}
        size="lg"
        type="submit"
        onClick={() => setcall(true)}
        className="px-6 py-3 rounded-xl bg-sky-500 hover:bg-sky-600 text-slate-900 font-semibold shadow-lg transition-transform transform hover:scale-105"
      >
        Start Detection
      </Button>

      {call && (
        <div className="mt-10 flex justify-center w-full">
          <img
            src="http://localhost:5000/video"
            alt="Live detection"
            className="rounded-xl border-4 border-sky-500 shadow-xl max-w-4xl w-full"
          />
        </div>
      )}
    </div>
  )
}

export default App
