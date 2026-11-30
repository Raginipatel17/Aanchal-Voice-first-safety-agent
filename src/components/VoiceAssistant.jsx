import { useState } from "react";
import SosButton from "./SosButton";

function VoiceAssistant() {
  const [text, setText] = useState("");
  const [reply,setReply]=useState("");
  const [listening, setListening] = useState(false);  
  
  const speakResponse = (message) => {
        const cleanMessage = message
        .replace(/\*\*/g, "")
        .replace(/\*/g, "")
        .replace(/#/g, "")
        .replace(/`/g, "")
        .trim();

    const speech = new SpeechSynthesisUtterance(cleanMessage);
    speech.lang = "hi-IN";
    speech.rate = 1;
    window.speechSynthesis.speak(speech);
  };
  const startListening = async() => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Speech recognition is not supported in this browser.");
      return;
    }

    const recognition = new SpeechRecognition();

    recognition.lang = "hi-IN";
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = () => setListening(true);

    recognition.onresult = async(event) => {
      const message=event.results[0][0].transcript;
      setText(message);
      
      try{
        
        const sendmessage=await fetch('http://localhost:5000/chat',{
          method: 'POST',
          headers: {
          'Content-Type': 'application/json',
         },
        body: JSON.stringify({ message })
        })
        const response=await sendmessage.json();
        console.log("Gemini response:", response);
        setReply(response.reply);
        speakResponse(response.reply);
      }catch(error){
        console.error('Error',error)
      }
    };
    recognition.onend = () => setListening(false);

    recognition.start();
  };

  return (
    <div>
      <SosButton onClick={startListening} islistening= {listening}/>
       
      <p>You said: {text}</p>
      <p>Aanchal: {reply}</p>
    </div>
  );
}

export default VoiceAssistant;