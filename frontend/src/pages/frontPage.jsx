import { Button } from "@components/components/ui/button";
import { useState } from "react";

function frontPage(){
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
        (call && (
            <img src="http://localhost:5000/video" alt="Live detection" className="mt-30 rounded-lg shadow-lg" />
        ))
      </div>
    </>
  )
}
export default frontPage;