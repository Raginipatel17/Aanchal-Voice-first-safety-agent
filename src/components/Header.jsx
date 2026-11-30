import { useState } from "react";
import logo from "../assets/logo.png";
import { Settings } from "lucide-react";
import PersonalSetting from "../pages/PersonalSetting";
import '../App.css';
export function Header() {
  const [slider,setSlider]=useState(false);

  return (
  <div className="bg-red">
      <div className="flex justify-between  items-center">
        <div><img src={logo} width={150} height={100}/></div>
        <div className="me-5 border-2 p-2 rounded-full cursor-pointer" ><Settings onClick={()=>setSlider(!slider)}/></div>
        <PersonalSetting className={(slider)?'sidebar-slider':'sidebar-hidden'} closeSidebar={() => setSlider(false)}/>
      </div>
    </div>
  );
}