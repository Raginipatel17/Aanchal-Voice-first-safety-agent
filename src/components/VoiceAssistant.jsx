import { useState, useEffect } from "react";
import SosButton from "./SosButton";
import {
    MessageCircle,
    ShieldCheck,
    Mic,
    Phone,
    MapPin,
    Sparkles
} from "lucide-react";

function VoiceAssistant() {
    const API_BASE_URL =
    import.meta.env.VITE_API_URL || "http://localhost:5000";
  const [text, setText] = useState([]);
  const [reply,setReply]=useState([]);
  const [listening, setListening] = useState(false);  
  const [whatsappLink, setWhatsappLink] = useState("");
const [shareContactName, setShareContactName] = useState("");
const [callContact, setCallContact] = useState(null);
const [actionError, setActionError] = useState("");
  
  
const [awaitingSafetyCommand, setAwaitingSafetyCommand] = useState(false);
const [activationPhrase, setActivationPhrase] = useState(() => {
    try {
        const saved = JSON.parse(
            localStorage.getItem("aanchalPreferences") || "{}"
        );
        
        return saved.phrase || "";
    } catch (error) {
        return error;
    }
});
useEffect(() => {
    const updatePhrase = () => {
        try {
            const saved = JSON.parse(
                localStorage.getItem("aanchalPreferences") || "{}"
            );
            
            setActivationPhrase(saved.phrase || "");
        } catch (error) {
            console.error("Could not load activation phrase:", error);
        }
    };
    
    window.addEventListener("aanchalPreferencesUpdated", updatePhrase);
    
    return () => {
        window.removeEventListener(
            "aanchalPreferencesUpdated",
            updatePhrase
        );
    };
}, []);

const detectLocalAction = (message) => {
    try {
        const savedData = localStorage.getItem("aanchalPreferences");
        if (!savedData) return null;

        const preferences = JSON.parse(savedData);
        const contacts = Array.isArray(preferences.contacts)
        ? preferences.contacts
        : [];
        
        const normalize = (value) =>
            String(value || "")
        .normalize("NFC")
        .toLowerCase()
        .replace(/[^\p{L}\p{M}\p{N}\s]/gu, " ")
        .replace(/\s+/g, " ")
        .trim();
        
        const spokenText = normalize(message);
        
        // Different ways people may refer to relationships
        const relationshipAliases = {
            brother: ["brother", "bro", "भाई", "भैया", "bhai", "bhaiya"],
            sister: ["sister", "बहन", "दीदी", "didi"],
            mother: ["mother", "mom", "mummy", "माँ", "मम्मी", "मां", "अम्मा"],
            father: ["father", "dad", "पापा", "पिताजी", "बाबा"],
            husband: ["husband", "पति"],
            wife: ["wife", "पत्नी", "बीवी"],
            friend: ["friend", "दोस्त", "मित्र"]
        };

        const locationRequest =
        /(लोकेशन|स्थान|जगह|location|gps)/i.test(spokenText) &&
            /(भेज|शेयर|साझा|बताओ|send|share|bhej|bhejo)/i.test(spokenText);

            const callRequest =
            /(कॉल|फोन|फ़ोन|call|phone|ring|dial|लगाओ|लगा दो|मिलाओ|मिला दो|करो)/i.test(spokenText);

            if (!locationRequest && !callRequest) return null;
            
            // Find contacts by name, spoken name, alias or relationship
            const matchedContacts = contacts.filter((contact) => {

                const names = [
                    contact.name,
                    contact.spokenName,
                ...(Array.isArray(contact.aliases) ? contact.aliases : [])
            ];

            const nameMatched = names.some((name) => {
                const normalizedName = normalize(name);
                return normalizedName &&
                    spokenText.includes(normalizedName);
                });
                
                const relationship = normalize(contact.relationship);
                const aliases = relationshipAliases[relationship] || [relationship];
                
                const relationshipMatched = aliases.some((alias) =>
                    spokenText.includes(normalize(alias))
            );

            return nameMatched || relationshipMatched;
        });
        
        // No matching contact
        if (matchedContacts.length === 0) {
            return {
                action: "NONE",
                reply: "मुझे आपका संपर्क नहीं मिला। कृपया बताएं किसे संपर्क करना है।"
            };
        }
        
        // Multiple matching contacts: ask instead of guessing
        if (matchedContacts.length > 1) {
            return {
                action: "NONE",
                reply: "आपके एक से अधिक मिलते-जुलते संपर्क हैं। कृपया उनका नाम बताएं।"
            };
        }
        
        const contact = matchedContacts[0];
        
        return {
            action: locationRequest
            ? "SHARE_LOCATION"
            : "CALL_CONTACT",
            contactName: contact.name,
            reply: locationRequest
            ? `${contact.name} को आपकी लोकेशन भेजने की तैयारी कर रही हूँ।`
            : `${contact.name} को कॉल करने की तैयारी कर रही हूँ।`
        };
        
    } catch (error) {
        console.error("Local action error:", error);
        return null;
    }
};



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
        const findTrustedContact = (contactName) => {
            try {
                const savedData = localStorage.getItem("aanchalPreferences");
                
        if (!savedData) return null;
        
        const preferences = JSON.parse(savedData);
        const contacts = preferences.contacts || [];
        
        return contacts.find(
            (contact) =>
                contact.name?.trim().toLowerCase() ===
            contactName.trim().toLowerCase()
        ) || null;
        
    } catch (error) {
        console.error("Contact lookup error:", error);
        return null;
    }
};
const prepareLocationShare = (contactName) => {
    
    setWhatsappLink("");
    setCallContact(null);
    setActionError("");
    
    const contact = findTrustedContact(contactName);
    
    if (!contact) {
        setActionError(`I couldn't find ${contactName}.`);
        return;
    }
    
    let phone = String(
        contact.phone || contact.phonenumber || ""
    ).replace(/\D/g, "");

    if (phone.length === 10) {
        phone = "91" + phone;
    }
    
    if (phone.length < 8 || phone.length > 15) {
        setActionError("Invalid trusted contact number.");
        return;
    }
    
    if (!navigator.geolocation) {
        setActionError("Location is not supported.");
        return;
    }
    
    navigator.geolocation.getCurrentPosition(
        
        (position) => {

            const { latitude, longitude } = position.coords;
            
            const mapLink =
            `https://www.google.com/maps?q=${latitude},${longitude}`;
            
            const message =
            `I need help. Please check my current location: ${mapLink}`;
            
            const url =
            `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
            
            setWhatsappLink(url);
            setShareContactName(contact.name);
            
        },
        
        (error) => {
            console.error(error);
            setActionError("Please allow location access.");
        },
        
        {
            enableHighAccuracy: true,
            timeout: 15000,
            maximumAge: 0
        }
    );
};
const prepareCall = (contactName) => {
    
    setWhatsappLink("");
    setCallContact(null);
    setActionError("");
    
    const contact = findTrustedContact(contactName);
    
    if (!contact) {
        setActionError(`I couldn't find ${contactName}.`);
        return;
    }
    
    let phone = String(
        contact.phone || contact.phonenumber || ""
    ).replace(/\D/g, "");
    
    if (phone.length === 10) {
        phone = "91" + phone;
    }
    
    if (phone.length < 8 || phone.length > 15) {
        setActionError("Invalid contact number.");
        return;
    }
    
    setCallContact({
        name: contact.name,
        phone: phone
    });
};


const normalizeVoiceText = (value) =>
    String(value || "")
.normalize("NFC")
.toLowerCase()
.replace(/[^\p{L}\p{M}\p{N}\s]/gu, " ")
.replace(/\s+/g, " ")
.trim();


const containsActivationPhrase = (message) => {
    try {
        const savedData = localStorage.getItem("aanchalPreferences");
        
        if (!savedData) return false;
        
        const preferences = JSON.parse(savedData);
        
        const phrase = normalizeVoiceText(preferences.phrase);
        const spokenText = normalizeVoiceText(message);

        // Detect the activation phrase anywhere in the sentence
        return phrase.length > 0 && spokenText.includes(phrase);
        
    } catch (error) {
        console.error("Activation detection error:", error);
        return false;
    }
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
    
    
    recognition.onresult = async (event) => {
        
        const message = event.results[0][0].transcript;
        
        console.log("Recognised speech:", message);
        
        setText((prev) => [...prev, message]);
        
        // Check whether the user said the activation phrase
        if (containsActivationPhrase(message)) {
            
            setAwaitingSafetyCommand(true);
            
            const activationReply =
            "जी, बताइए। आप किसे कॉल करना चाहेंगी या किसके साथ अपनी लोकेशन साझा करना चाहेंगी?";
            
            setReply((prev) => [...prev, activationReply]);
            
            speakResponse(activationReply);
            
            return;
        }
        
        // Keep your existing Gemini-first and JavaScript fallback code below.
        
        try {
            // Get contact names, but don't send their phone numbers to Gemini
            const preferences = JSON.parse(
                localStorage.getItem("aanchalPreferences") || "{}"
            );
            
            const safeContacts = (preferences.contacts || []).map(
                ({ name, relationship, spokenName, aliases }) => ({
                    name,
                    relationship,
                    spokenName,
                    aliases
                })
            );
            
            // FIRST: Try Gemini
            const sendmessage = await fetch(`${API_BASE_URL}/chat`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    message,
                    contacts: safeContacts
            })
        });
        
        if (!sendmessage.ok) {
            throw new Error(`Gemini request failed: ${sendmessage.status}`);
        }
        
        const response = await sendmessage.json();
        
        if (!response.reply) {
            throw new Error("Gemini returned an empty response.");
        }
        
        console.log("Gemini response:", response);
        
        setReply((prev) => [...prev, response.reply]);
        speakResponse(response.reply);
        
        // Execute action identified by Gemini
        if (
            response.action === "SHARE_LOCATION" &&
            response.contactName
        ) {
            prepareLocationShare(response.contactName);
        }

        if (
            response.action === "CALL_CONTACT" &&
            response.contactName
        ) {
            prepareCall(response.contactName);
        }
        
    } catch (error) {
        
        // SECOND: Gemini failed. Use built-in JavaScript detection.
        console.warn("Gemini unavailable. Using local fallback:", error);
        
        const localAction = detectLocalAction(message);
        
        const fallbackReply = localAction
        ? localAction.reply
        : "मैं आपकी मदद के लिए यहाँ हूँ। आप किसी भरोसेमंद संपर्क को कॉल करने या अपनी लोकेशन भेजने के लिए कह सकती हैं।";
        
        setReply((prev) => [...prev, fallbackReply]);
        speakResponse(fallbackReply);
        
        if (localAction?.action === "CALL_CONTACT") {
            prepareCall(localAction.contactName);
            setAwaitingSafetyCommand(false);
        }
        
        if (localAction?.action === "SHARE_LOCATION") {
            prepareLocationShare(localAction.contactName);
            setAwaitingSafetyCommand(false);
}
}
};

recognition.onend = () => setListening(false);

recognition.start();
console.log(awaitingSafetyCommand);
};
//   const startListening = async() => {
    //     const SpeechRecognition =
    //       window.SpeechRecognition || window.webkitSpeechRecognition;
    
    //     if (!SpeechRecognition) {
        //       alert("Speech recognition is not supported in this browser.");
        //       return;
        //     }
        
        //     const recognition = new SpeechRecognition();
        
        //     recognition.lang = "hi-IN";
        //     recognition.continuous = false;
        //     recognition.interimResults = false;
        
        //     recognition.onstart = () => setListening(true);
        
        //     recognition.onresult = async(event) => {
            //       const message=event.results[0][0].transcript;
            //       setText((prev) => [...prev, message]);
            
            
            //       try{
        
//         const sendmessage=await fetch('http://localhost:5000/chat',{
//           method: 'POST',
//           headers: {
//           'Content-Type': 'application/json',
//          },
//         body: JSON.stringify({ message })
//         })
//         const response=await sendmessage.json();
//         const answer = response.reply;

// console.log("Gemini action:", response.action);
// console.log("Selected contact:", response.contactName);

// setReply((prev) => [...prev, answer]);

// speakResponse(answer);

// // Execute the requested action
// if (response.action === "SHARE_LOCATION") {
//     prepareLocationShare(response.contactName);
// }

// if (response.action === "CALL_CONTACT") {
//     prepareCall(response.contactName);
// }
//       }catch(error){
//         console.error('Error',error)
//       }
//     };
//     recognition.onend = () => setListening(false);

//     recognition.start();
//   };

  
return (
    <div className="w-full grid grid-cols-1 lg:grid-cols-[minmax(0,1.8fr)_minmax(300px,1fr)] gap-5 items-start">

        {/* CHAT SECTION */}
        <section className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden min-h-[550px] h-[700px] flex flex-col">

            {/* Chat Header */}
            <div className="flex items-center justify-between p-5 border-b border-gray-100">

                <div className="flex items-center gap-3">

                    <div className="w-11 h-11 rounded-xl bg-blue-50 flex items-center justify-center">
                        <MessageCircle className="text-blue-600" size={22} />
                    </div>

                    <div>
                        <h2 className="text-lg font-bold text-gray-900">
                            Chat with Aanchal
                        </h2>

                        <p className="text-xs text-gray-500 mt-1">
                            Your personal safety assistant
                        </p>
                    </div>

                </div>

                <span className="text-xs text-gray-500 bg-gray-100 px-3 py-2 rounded-full">
                    {text.length} Messages
                </span>

            </div>


            {/* Conversation */}
            <div className="flex-1 p-5 space-y-5 overflow-y-auto max-h-[560px]">

                {text.length === 0 ? (

                    <div className="h-full min-h-[350px] flex flex-col items-center justify-center text-center">

                        <div className="w-16 h-16 rounded-2xl bg-blue-50 flex items-center justify-center mb-4">
                            <Sparkles className="text-blue-600" size={28} />
                        </div>

                        <h3 className="font-semibold text-gray-800 text-lg">
                            Welcome to Aanchal
                        </h3>

                        <p className="text-sm text-gray-500 mt-2 max-w-xs">
                            Start a conversation using your voice.
                            Aanchal is here to assist you.
                        </p>

                    </div>

                ) : (

                    text.map((userMessage, index) => (

                        userMessage?.trim() && (

                            <div key={index} className="space-y-4">

                                {/* User Message */}
                                <div className="flex justify-end">

                                    <div className="max-w-[85%]">

                                        <p className="text-xs text-gray-400 text-right mb-1">
                                            You
                                        </p>

                                        <div className="bg-blue-600 text-white px-4 py-3 rounded-2xl rounded-tr-sm shadow-sm">
                                            <p className="text-sm leading-relaxed">
                                                {userMessage}
                                            </p>
                                        </div>

                                    </div>

                                </div>


                                {/* Aanchal Response */}
                                {reply[index] && (

                                    <div className="flex justify-start">

                                        <div className="max-w-[85%]">

                                            <div className="flex items-center gap-2 mb-1">

                                                <div className="w-6 h-6 rounded-lg bg-blue-50 flex items-center justify-center">
                                                    <ShieldCheck size={14} className="text-blue-600" />
                                                </div>

                                                <p className="text-xs text-gray-500 font-medium">
                                                    Aanchal
                                                </p>

                                            </div>

                                            <div className="bg-gray-100 text-gray-800 px-4 py-3 rounded-2xl rounded-tl-sm">
                                                <p className="text-sm leading-relaxed">
                                                    {reply[index]}
                                                </p>
                                            </div>

                                        </div>

                                    </div>

                                )}

                            </div>

                        )

                    ))

                )}

            </div>

        </section>


        {/* VOICE ASSISTANT SECTION */}
        <section className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 sm:p-6 flex flex-col items-center">

            {/* Heading */}
            <div className="w-full flex items-center gap-3 mb-7">

                <div className="w-11 h-11 rounded-xl bg-green-50 flex items-center justify-center">
                    <Mic className="text-green-600" size={22} />
                </div>

                <div>
                    <h2 className="text-lg font-bold text-gray-900">
                        Voice Assistant
                    </h2>

                    <p className="text-xs text-gray-500 mt-1">
                        Talk naturally with Aanchal
                    </p>
                </div>

            </div>


            {/* Microphone */}
            <div className="w-full bg-gray-50 rounded-2xl border border-gray-100 p-7 flex flex-col items-center">

         

                <SosButton
                    onClick={startListening}
                    islistening={listening}
                />

                <p className="text-sm font-medium text-gray-800 mt-5">
                    {listening
                        ? "Listening to you..."
                        : "Tap to speak"}
                </p>

                <p className="text-xs text-gray-500 mt-1 text-center">
                    {listening
                        ? "Please speak clearly"
                        : "Press the microphone to start a conversation"}
                </p>

            </div>


            {/* Activation Phrase */}
            <div className="w-full mt-5 rounded-xl border border-blue-100 bg-blue-50/70 p-4">

                <div className="flex items-center gap-2 mb-3">

                    <ShieldCheck size={18} className="text-blue-600" />

                    <h3 className="text-sm font-semibold text-gray-800">
                        Your Activation Phrase
                    </h3>

                </div>

                <div className="bg-white border border-blue-100 rounded-xl p-4 text-center">

                    <p className="text-xl font-bold text-blue-700">
                        {activationPhrase || "Set your phrase in Personal Settings"}
                    </p>

                </div>

                <p className="text-xs text-gray-500 mt-3 leading-relaxed">
                    Say this phrase to activate Aanchal's safety assistance.
                </p>

                {awaitingSafetyCommand && (

                    <div className="mt-3 flex items-center gap-2 text-sm font-medium text-green-700">
                        <span className="w-2 h-2 rounded-full bg-green-500"></span>
                        Aanchal is ready for your instruction.
                    </div>

                )}

            </div>


            {/* Errors */}
            {actionError && (

                <div className="w-full mt-4 p-3 rounded-xl bg-red-50 border border-red-100 text-red-600 text-sm">
                    {actionError}
                </div>

            )}


            {/* Call Action */}
            {callContact && (

                <a
                    href={`tel:+${callContact.phone}`}
                    className="w-full mt-4 flex items-center justify-center gap-2 bg-gray-900 hover:bg-gray-800 text-white font-semibold p-3.5 rounded-xl transition"
                >

                    <Phone size={18} />

                    Call {callContact.name}

                </a>

            )}


            {/* Location Action */}
            {whatsappLink && (

                <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full mt-4 flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white font-semibold p-3.5 rounded-xl transition"
                >

                    <MapPin size={18} />

                    Share Location with {shareContactName}

                </a>

            )}

        </section>

    </div>
);

}

export default VoiceAssistant;