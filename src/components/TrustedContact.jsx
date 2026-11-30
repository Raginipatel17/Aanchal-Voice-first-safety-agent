import { useState, useEffect } from 'react';

export default function Trustedcontacts() {
    const [shareLink, setShareLink] = useState("");
const [shareFor, setShareFor] = useState("");
const [locationError, setLocationError] = useState("");
    // Read contacts when the component initializes
    const [contacts, setContacts] = useState(() => {

        try {
            const savedData = localStorage.getItem('aanchalPreferences');

            if (!savedData) return [];

            const preferences = JSON.parse(savedData);

            return Array.isArray(preferences.contacts)
                ? preferences.contacts
                : [];

        } catch (error) {
            console.error('Unable to read saved contacts:', error);
            return [];
        }

    });

    // Listen for changes when PersonalSetting saves new contacts
    useEffect(() => {

        const updateContacts = () => {

            try {
                const savedData = localStorage.getItem('aanchalPreferences');

                if (!savedData) {
                    setContacts([]);
                    return;
                }

                const preferences = JSON.parse(savedData);

                setContacts(
                    Array.isArray(preferences.contacts)
                        ? preferences.contacts
                        : []
                );

            } catch (error) {
                console.error(error);
                setContacts([]);
            }
        };

        window.addEventListener(
            'aanchalPreferencesUpdated',
            updateContacts
        );

        return () => {
            window.removeEventListener(
                'aanchalPreferencesUpdated',
                updateContacts
            );
        };

    }, []);

    const shareLocation = (contact, index) => {

    setShareLink("");
    setShareFor(null);
    setLocationError("");

    // Get the contact's phone number
    const rawPhone = String(
        contact.phone || contact.phonenumber || ""
    );

    let phone = rawPhone.replace(/\D/g, "");

    // Add India's country code if it is a 10-digit number
    if (phone.length === 10) {
        phone = "91" + phone;
    }

    if (phone.length < 8 || phone.length > 15) {
        setLocationError("Please check the contact's phone number.");
        return;
    }

    if (!navigator.geolocation) {
        setLocationError("Location is not supported by your browser.");
        return;
    }

    navigator.geolocation.getCurrentPosition(

        (position) => {

            const latitude = position.coords.latitude;
            const longitude = position.coords.longitude;

            const mapLink =
                `https://www.google.com/maps?q=${latitude},${longitude}`;

            const message =
                `Emergency! I need help. Please check my current location: ${mapLink}`;

            const whatsappURL =
                `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

            setShareLink(whatsappURL);
            setShareFor(index);
        },

        (error) => {
            console.error("Location error:", error);
            console.error("Location error:", locationError);

            setLocationError(
                "Unable to get your location. Please allow location access."
            );
        },

        {
            enableHighAccuracy: true,
            timeout: 15000,
            maximumAge: 0
        }
    );
};

    return (
        
<div className="w-full p-6 md:p-8 bg-gray-50 min-h-full">

    {/* Section Header */}
    <div className="flex flex-col sm:flex-row sm:items-center
                    sm:justify-between gap-4 mb-8">

        <div>
            <h2 className="text-2xl font-bold text-gray-900">
                Trusted Contacts
            </h2>

            <p className="text-sm text-gray-500 mt-1">
                People you can reach out to during an emergency.
            </p>
        </div>

        <div className="inline-flex items-center gap-2 px-4 py-2
                        bg-white border border-gray-200 rounded-full
                        text-sm text-gray-600 w-fit">
            <span className="w-2 h-2 rounded-full bg-green-500"></span>
            {contacts.length} Saved Contacts
        </div>

    </div>

    {/* Empty State */}
    {contacts.length === 0 ? (

        <div className="bg-white border border-gray-200 rounded-2xl
                        p-10 text-center shadow-sm">

            <div className="w-16 h-16 mx-auto rounded-full
                            bg-gray-100 flex items-center justify-center
                            text-3xl mb-4">
                👥
            </div>

            <h3 className="text-lg font-semibold text-gray-800">
                No trusted contacts yet
            </h3>

            <p className="text-sm text-gray-500 mt-2 max-w-sm mx-auto">
                Add trusted people through Personal Setup so you
                can contact them whenever you need assistance.
            </p>

        </div>

    ) : (

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">

            {contacts.map((contact, index) => {

                const phone = contact.phone || contact.phonenumber || "";
                const initials = contact.name
                    ? contact.name.trim().charAt(0).toUpperCase()
                    : "?";

                return (

                    <div
                        key={index}
                        className="bg-white border border-gray-200
                                   rounded-2xl p-5 shadow-sm
                                   hover:shadow-md hover:border-gray-300
                                   transition-all duration-200"
                    >

                        {/* Contact Details */}
                        <div className="flex items-center gap-4">

                            <div className="w-12 h-12 shrink-0
                                            rounded-xl bg-blue-50
                                            text-blue-700 flex
                                            items-center justify-center
                                            text-xl font-bold">
                                {initials}
                            </div>

                            <div className="min-w-0 flex-1">
                                <h3 className="text-base font-semibold
                                               text-gray-900 truncate">
                                    {contact.name}
                                </h3>

                                <p className="text-sm text-gray-500 mt-1">
                                    {contact.relationship || "Trusted Contact"}
                                </p>
                            </div>

                            <span className="text-xs font-medium
                                             text-green-700 bg-green-50
                                             border border-green-100
                                             px-2.5 py-1 rounded-full">
                                Trusted
                            </span>

                        </div>

                        {/* Phone Number */}
                        <div className="mt-5 pt-4 border-t border-gray-100">

                            <p className="text-xs font-medium
                                          uppercase tracking-wide
                                          text-gray-400 mb-1">
                                Phone number
                            </p>

                            <p className="text-sm font-medium text-gray-800">
                                {phone || "No phone number available"}
                            </p>

                        </div>

                        {/* Action Buttons */}
                        <div className="grid grid-cols-2 gap-3 mt-5">

                            <a
                                href={phone ? `tel:${phone}` : undefined}
                                aria-disabled={!phone}
                                className={`flex items-center justify-center
                                            gap-2 px-3 py-3 rounded-xl
                                            text-sm font-semibold
                                            transition-colors
                                            ${phone
                                                ? "bg-gray-900 text-white hover:bg-gray-800"
                                                : "bg-gray-100 text-gray-400 cursor-not-allowed"
                                            }`}
                            >
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="17"
                                    height="17"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                >
                                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2
                                    19.79 19.79 0 0 1-8.63-3.07
                                    19.5 19.5 0 0 1-6-6
                                    19.79 19.79 0 0 1-3.07-8.67
                                    A2 2 0 0 1 4.11 2h3
                                    a2 2 0 0 1 2 1.72
                                    c.12.96.36 1.9.7 2.8
                                    a2 2 0 0 1-.45 2.11
                                    L8.09 9.91a16 16 0 0 0 6 6
                                    l1.27-1.27a2 2 0 0 1 2.11-.45
                                    c.9.34 1.84.58 2.8.7
                                    A2 2 0 0 1 22 16.92z"/>
                                </svg>
                                Call
                            </a>

                            <button
                                type="button"
                                disabled={!phone}
                                onClick={() => shareLocation(contact, index)}
                                className="flex items-center justify-center
                                           gap-2 px-3 py-3 rounded-xl
                                           bg-green-600 text-white
                                           text-sm font-semibold
                                           hover:bg-green-700
                                           disabled:bg-gray-200
                                           disabled:text-gray-400
                                           disabled:cursor-not-allowed
                                           transition-colors"
                            >
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="17"
                                    height="17"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                >
                                    <path d="M20 11.5a8.4 8.4 0 0 1-.9 3.8
                                    8.5 8.5 0 0 1-7.6 4.7
                                    8.4 8.4 0 0 1-3.8-.9L3 21l1.9-4.7
                                    a8.4 8.4 0 0 1-.9-3.8
                                    8.5 8.5 0 0 1 4.7-7.6
                                    8.4 8.4 0 0 1 3.8-.9h.5
                                    a8.5 8.5 0 0 1 7.5 7.5v.5z"/>
                                </svg>
                                Share Location
                            </button>

                        </div>

                        {/* WhatsApp Confirmation Link */}
                        {shareLink && shareFor === index && (

                            <a
                                href={shareLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center justify-center
                                           gap-2 mt-3 w-full py-3
                                           rounded-xl border border-green-200
                                           bg-green-50 text-green-800
                                           text-sm font-semibold
                                           hover:bg-green-100 transition-colors"
                            >
                                Open WhatsApp and Send
                                <span aria-hidden="true">↗</span>
                            </a>

                        )}

                    </div>
                );
            })}

        </div>

    )}

</div>

    );
}