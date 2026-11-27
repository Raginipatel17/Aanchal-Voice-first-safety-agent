import {Mic} from "lucide-react";
import {MicOff} from "lucide-react";
import { useState } from "react";
import '../App.css'
export default function SosButton() {
  const [micOn, setMicOn] = useState(false);
  return (
    <button className="sos-button" onClick={()=>{setMicOn(!micOn)}}>
      {micOn?<Mic />:<MicOff />}
      
    </button>
  )
}
