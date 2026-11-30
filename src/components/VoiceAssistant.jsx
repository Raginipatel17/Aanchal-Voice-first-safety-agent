import { useState } from "react";
import SosButton from "./SosButton";

function VoiceAssistant() {
  const [text, setText] = useState([]);
  const [reply,setReply]=useState([]);
  const [listening, setListening] = useState(false);  
  
      const speakResponse = (message) => {

        const cleanMessage = message
            // Remove Markdown list bullets
            .replace(/^\s*[*•-]\s+/gm, "")

            // Remove asterisks, backticks and formatting symbols
            .replace(/[*_`#~]/g, "")

            // Remove emojis and emoji-related characters
            // eslint-disable-next-line no-misleading-character-class
            .replace(/[\p{Extended_Pictographic}\p{Emoji_Modifier}\p{Regional_Indicator}\uFE0E\uFE0F\u200D\u20E3]/gu, "")

            // Remove unnecessary extra spaces
            .replace(/[ \t]{2,}/g, " ")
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
      setText((prev) => [...prev, message]);
      
      
      try{
        
        const sendmessage=await fetch('http://localhost:5000/chat',{
          method: 'POST',
          headers: {
          'Content-Type': 'application/json',
         },
        body: JSON.stringify({ message })
        })
        const response=await sendmessage.json();
          const answer = response.reply;
        // console.log("Gemini response:", response);
        setReply((prev) => [...prev, answer]);
        speakResponse(response.reply);
      }catch(error){
        console.error('Error',error)
      }
    };
    recognition.onend = () => setListening(false);

    recognition.start();
  };

  return (
    <div className="flex flex-col md:flex-row gap-5 w-full  items-stretch" >

        {/* Chat Interface */}
        <div className="w-full md:w-2/3 order-1 
                        bg-white rounded-2xl shadow-md 
                        border border-gray-200 p-5 
                        min-h-[300px] md:min-h-[420px] h-[500px]" style={{"overflow-y":"scroll"}}>

            <h2 className="text-xl font-semibold mb-5">
                Chat with Aanchal
            </h2>

            <div className="space-y-4">

                {text.map((userMessage, index) => (
                  userMessage.length!=0?

                  
    <div key={index}>

        <div className="flex justify-end mb-3">
            <div className="bg-blue-100 p-3 rounded-xl">
                <p className="text-xs font-semibold">You</p>
                <p>{userMessage}</p>
            </div>
        </div>

        {reply[index] && (
            <div className="flex justify-start mb-3">
                <div className="bg-gray-100 p-3 rounded-xl">
                    <p className="text-xs font-semibold">Aanchal</p>
                    <p>{reply[index]}</p>
                </div>
            </div>
        )}

    </div>
:<p className="text-gray-500">
                    No message yet.
                   
                </p>))}

                {!text && !reply && (
                    <p className="text-gray-400 text-center mt-16">
                        Your conversation with Aanchal will appear here.
                    </p>
                )}

            </div>
        </div>


        {/* Microphone Interface */}
        <div className="w-full md:w-1/3 order-2 
                        bg-gray-50 rounded-2xl shadow-md 
                        border border-gray-200 p-5 
                        min-h-[200px] md:min-h-[420px]
                        flex flex-col items-center justify-center">

            <h2 className="text-xl font-semibold mb-5">
                Voice Assistant
            </h2>

            <SosButton
                onClick={startListening}
                islistening={listening}
            />

            <p className="text-sm text-gray-500 mt-4 text-center">
                {listening
                    ? "Listening... Speak now"
                    : "Tap the microphone to talk to Aanchal"}
            </p>

        </div>

    </div>
);
}

export default VoiceAssistant;