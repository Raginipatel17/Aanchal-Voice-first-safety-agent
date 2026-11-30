import '../App.css';
import { useState } from 'react';
export default function PersonalSetting({className,closeSidebar}) {
    const [contacts,setcontacts]=useState([{
        name:"",
        phonenumber:"",
        relationship:""
    }])
   const addcontact=()=>{
    setcontacts([...contacts,
        {name:'',phonenumber:"",
        relationship:""}
    ])
   }
    const removeContact = (index) => {
    const confirmDelete = window.confirm(
        'Are you sure you want to remove this contact?'
    );

    if (confirmDelete) {
            setcontacts(
                contacts.filter((_, i) => i !== index)
            );
        }
    };
    const handlesubmit = (e) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);

    const preferences = {
        name: formData.get('name'),
        phrase: formData.get('phrase'),
        contacts: contacts,
        language: formData.get('language'),
        locationShare: formData.get('locationShare') === 'on'
    };

    localStorage.setItem(
        'aanchalPreferences',
        JSON.stringify(preferences)
    );
    
    // window.dispatchEvent(
    //     new Event('aanchalPreferencesUpdated')
    // );

    alert('Your preferences have been saved!');

    closeSidebar?.();
};
  return (
    <div className={className}>
        
<form onSubmit={handlesubmit} className="max-w-lg mx-auto  p-6 sm:p-8 rounded-2xl shadow-lg border border-gray-100 space-y-6">

    <div>
        <div className='flex justify-between items-end'>

        <h2 className="text-2xl font-semibold text-gray-900">Personal Setup</h2>
        <h2 className="text-xl font-bold text-red-500 cursor-pointer border-2 px-[10px] pt-[0px] pb-[4px] rounded-full" onClick={closeSidebar}>x</h2>
        </div>
        <p className="text-sm text-gray-500 mt-1">
            Set up your safety preferences and trusted contact.
        </p>
    </div>

    <div>
        <label for="name" className="block text-sm font-medium text-gray-700 mb-2">
            Your name
        </label>
        <input
            type="text"
            id="name"
            name="name"
            placeholder="Enter your full name"
            className="w-full px-4 py-3 rounded-xl border border-gray-300  focus:ring-2 focus:ring-black-500 focus:border-black-500 transition"
        />
    </div>

    <div>
        <label for="phrase" className="block text-sm font-medium text-gray-700 mb-2">
            Your activation phrase
        </label>
        <input
            type="text"
            id="phrase"
            name="phrase"
            placeholder="e.g. I need help"
            className="w-full px-4 py-3 rounded-xl border border-gray-300  focus:ring-2 focus:ring-black-500 focus:border-black-500 transition"
        />
        <p className="text-xs text-gray-500 mt-2">
            A phrase you can use to activate your safety assistant.
        </p>
    </div>

    <div>
    {contacts.map((contact, index) => (
        <div key={index} className="mb-5">

            <div className="flex justify-between items-center mb-3">

    <h3 className="font-semibold text-gray-800">
        Trusted Contact {index + 1}
    </h3>

    <button
        type="button"
        onClick={() => removeContact(index)}
        className="text-red-500 hover:text-red-700
                   text-2xl font-bold px-2 cursor-pointer"
        title="Remove contact"
    >
        ×
    </button>

</div>

            
            <label
                htmlFor={`contact-name-${index}`}
                className="block text-sm font-medium text-gray-700 mb-2"
            >
                Contact person's name
            </label>

            <input
                type="text"
                id={`contact-name-${index}`}
                value={contact.name}
                onChange={(e) => {
                    const updated = [...contacts];
                    updated[index].name = e.target.value;
                    setcontacts(updated);
                }}
                placeholder="Contact person's name"
                required
                className="w-full px-4 py-3 rounded-xl border border-gray-300"
            />

            <label
                htmlFor={`contact-phone-${index}`}
                className="block text-sm font-medium text-gray-700 mt-4 mb-2"
            >
                Phone number
            </label>

            <input
                type="tel"
                id={`contact-phone-${index}`}
                value={contact.phone}
                onChange={(e) => {
                    const updated = [...contacts];
                    updated[index].phone = e.target.value;
                    setcontacts(updated);
                }}
                placeholder="Enter phone number"
                required
                className="w-full px-4 py-3 rounded-xl border border-gray-300"
            />

            <label
                htmlFor={`contact-relationship-${index}`}
                className="block text-sm font-medium text-gray-700 mt-4 mb-2"
            >
                Relationship
            </label>

            <input
                type="text"
                id={`contact-relationship-${index}`}
                value={contact.relationship}
                onChange={(e) => {
                    const updated = [...contacts];
                    updated[index].relationship = e.target.value;
                    setcontacts(updated);
                }}
                placeholder="Friend, Sister, Parent, etc."
                className="w-full px-4 py-3 rounded-xl border border-gray-300"
            />

        </div>
    ))}
</div>
    <button
        onClick={addcontact}
        className="w-full bg-black hover:bg-black text-white font-medium py-3 rounded-xl transition duration-200 shadow-md cursor-pointer"
    >
        +Add Trusted Contact
    </button>

    <div role='radiogroup'>
        <label className="block text-sm font-medium text-gray-700 mb-3">
            Preferred language
        </label>

        <div className="grid grid-cols-3 gap-3">

            <label className="flex items-center justify-center gap-2 p-3 border border-gray-300 rounded-xl cursor-pointer hover:border-black-500 transition">
                <input type="radio" name="language" value="Hindi" className="accent-black-600" />
                <span className="text-sm text-gray-700">Hindi</span>
            </label>

            <label className="flex items-center justify-center gap-2 p-3 border border-gray-300 rounded-xl cursor-pointer hover:border-black-500 transition">
                <input type="radio" name="language" value="English" className="accent-black-600" />
                <span className="text-sm text-gray-700">English</span>
            </label>

            <label className="flex items-center justify-center gap-2 p-3 border border-gray-300 rounded-xl cursor-pointer hover:border-black-500 transition">
                <input type="radio" name="language" value="Hinglish" className="accent-black-600" />
                <span className="text-sm text-gray-700">Hinglish</span>
            </label>

        </div>
    </div>

    <div className="flex items-start gap-3 p-4 bg-gray-100 rounded-xl">
        <input
            type="checkbox"
            id="location-share"
            name="locationShare"
            className="mt-1 w-4 h-4 accent-black cursor-pointer"
        />
        <div>
            <label for="location-share" className="text-sm font-medium text-gray-800 cursor-pointer">
                Share my location when I ask for help
            </label>
            <p className="text-xs text-gray-500 mt-1">
                Your location will be shared with your trusted contact when you request help.
            </p>
        </div>
    </div>

    <button
        type="submit"
        className="w-full bg-black hover:bg-black text-white font-medium py-3 rounded-xl transition duration-200 shadow-md cursor-pointer"
    >
        Save My Preferences
    </button>

</form>

    </div>
  )
}
