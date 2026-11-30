import {   useState } from 'react';

export default function Trustedcontacts() {

    const [contacts, setContacts] = useState([]);

   
        const savedData = localStorage.getItem('aanchalPreferences');
        
        if (savedData) {
            try {
                const preferences = JSON.parse(savedData);
                
                setContacts(
                    Array.isArray(preferences.contacts)
                        ? preferences.contacts
                        : []
                );
            } catch (error) {
                console.error('Unable to read saved contacts:', error);
            }
        }
//         useEffect(() => {

//     const updateContacts = () => {
//         const savedData = localStorage.getItem('aanchalPreferences');

//         if (savedData) {
//             const preferences = JSON.parse(savedData);

//             setContacts(
//                 Array.isArray(preferences.contacts)
//                     ? preferences.contacts
//                     : []
//             );
//         } else {
//             setContacts([]);
//         }
//     };

//     window.addEventListener(
//         'aanchalPreferencesUpdated',
//         updateContacts
//     );

//     return () => {
//         window.removeEventListener(
//             'aanchalPreferencesUpdated',
//             updateContacts
//         );
//     };

// }, []);

    return (
        <div className="p-6">

            <h2 className="text-2xl font-bold mb-5">
                Your Trusted Contacts
            </h2>

            {contacts.length === 0 ? (

                <p className="text-gray-500">
                    No trusted contacts added yet.
                    Please complete your Personal Setup.
                </p>

            ) : (

                <div className="grid gap-4 sm:grid-cols-2">

                    {contacts.map((contact, index) => (

                        <div
                            key={index}
                            className="border rounded-xl p-4 shadow-sm"
                        >

                            <h3 className="font-semibold text-lg">
                                {contact.name}
                            </h3>

                            <p className="text-sm text-gray-500">
                                {contact.relationship || 'Trusted Contact'}
                            </p>

                            <p className="mt-2">
                                {contact.phone}
                            </p>

                            <a
                                href={`tel:${contact.phone}`}
                                className="inline-flex items-center gap-2 bg-black text-white px-4 py-2 rounded-lg mt-4"
                            >
                                <span>☎</span>
                                Call
                            </a>

                        </div>

                    ))}

                </div>

            )}

        </div>
    );
}