import { useState } from 'react'
import './App.css'
import { Button } from '@components/components/ui/button'
function App() {
  const [call , setcall] = useState(false);

  return (
    <>
      <div className='flex flex-col font-bold items-center mt-15 justify-center text-3xl'>
        HELLO AND WELCOME TO THE LIVE OBJECT DETECTION

        <div> 
          <Button
            disabled = {false}
            size="lg"
            type="submit"
            className="w-full bg-grey-600 mt-40 cursor-pointer"
            variant="outline"
            onClick = {() => setcall(true)}
          >
            Start Detection
          </Button>
        </div>
      </div>
      <div>
        {call && (
            <img src="http://localhost:5000/video" alt="Live detection" className="mt-10 mb-20 flex items-center ml-70 rounded-lg w-200 h-100 shadow-lg" />
        )}
      </div>
    </>
  )
}

export default App
