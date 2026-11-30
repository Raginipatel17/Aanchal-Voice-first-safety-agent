import { Mic} from 'lucide-react';
import {MicOff} from "lucide-react";
import '../App.css'
export default function SosButton({islistening,onClick}) {
 
  return (
    <div className="flex justify-center items-center m-4">
    <button className='border-4  cursor-pointer rounded-full p-10' onClick={onClick}>
      {islistening?
        <Mic size={100} color="#3b82f6" strokeWidth={1.5}  fill="#dbeafe"/>
   
    :<MicOff size={100} color="#ff0000" strokeWidth={1.5}  fill="#ff6e6e"/>}
      
    </button>

    </div>
  )
}
