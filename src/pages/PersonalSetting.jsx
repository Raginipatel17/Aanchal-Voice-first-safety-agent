
import "../App.css";
import { useState } from "react";
import {
    X,
    UserRound,
    KeyRound,
    Users,
    Globe,
    MapPin,
    Plus,
    Trash2,
    ShieldCheck
} from "lucide-react";

const getSavedPreferences = () => {
    try {
        return JSON.parse(
            localStorage.getItem("aanchalPreferences") || "{}"
        );
    } catch (error) {
        console.error("Could not load preferences:", error);
        return {};
    }
};

export default function PersonalSetting({ className, closeSidebar }) {

    const [savedPreferences] = useState(getSavedPreferences);

    const [name, setName] = useState(savedPreferences.name || "");
    const [phrase, setPhrase] = useState(savedPreferences.phrase || "");

    const [contacts, setContacts] = useState(() => {
        return Array.isArray(savedPreferences.contacts) &&
            savedPreferences.contacts.length > 0
            ? savedPreferences.contacts
            : [{ name: "", phonenumber: "", relationship: "" }];
    });

    const [language, setLanguage] = useState(
        savedPreferences.language || "Hindi"
    );

    const [locationShare, setLocationShare] = useState(
        savedPreferences.locationShare || false
    );

    const addContact = () => {
        setContacts((prev) => [
            ...prev,
            {
                name: "",
                phonenumber: "",
                relationship: ""
            }
        ]);
    };

    const removeContact = (index) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to remove this contact?"
        );

        if (confirmDelete) {
            setContacts((prev) =>
                prev.filter((_, i) => i !== index)
            );
        }
    };

    const updateContact = (index, field, value) => {
        setContacts((prev) =>
            prev.map((contact, i) =>
                i === index
                    ? { ...contact, [field]: value }
                    : contact
            )
        );
    };

    const handlesubmit = (e) => {
        e.preventDefault();

        const preferences = {
            name,
            phrase,
            contacts: contacts.filter(
                (contact) =>
                    contact.name.trim() ||
                    contact.phonenumber.trim()
            ),
            language,
            locationShare
        };

        try {
            localStorage.setItem(
                "aanchalPreferences",
                JSON.stringify(preferences)
            );

            // Notify other components that preferences changed
            window.dispatchEvent(
                new Event("aanchalPreferencesUpdated")
            );

            alert("Your preferences have been saved!");

            closeSidebar?.();

        } catch (error) {
            console.error("Saving preferences failed:", error);
            alert("Unable to save your preferences. Please try again.");
        }
    };

    const inputClass =
        "w-full px-4 py-3 rounded-xl border border-gray-200 " +
        "bg-gray-50 text-gray-800 placeholder-gray-400 " +
        "focus:bg-white focus:outline-none focus:ring-2 " +
        "focus:ring-blue-500 focus:border-transparent transition";

    return (
        <div
            className={className}
            role="dialog"
            aria-modal="true"
            aria-label="Personal settings"
        >

            <div className="w-full h-full overflow-y-auto bg-gray-50 p-4 sm:p-6">

                <form
                    onSubmit={handlesubmit}
                    className="max-w-lg mx-auto bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden"
                >

                    {/* Header */}
                    <div className="flex items-center justify-between p-6 border-b border-gray-100">

                        <div className="flex items-center gap-3">

                            <div className="w-11 h-11 rounded-xl bg-blue-50 flex items-center justify-center">
                                <ShieldCheck className="text-blue-600" size={23} />
                            </div>

                            <div>
                                <h2 className="text-xl font-bold text-gray-900">
                                    Personal Settings
                                </h2>

                                <p className="text-xs text-gray-500 mt-1">
                                    Manage your safety preferences
                                </p>
                            </div>

                        </div>

                        <button
                            type="button"
                            onClick={closeSidebar}
                            aria-label="Close settings"
                            className="p-2 rounded-lg text-gray-500 hover:bg-gray-100 hover:text-gray-900 transition cursor-pointer"
                        >
                            <X size={21} />
                        </button>

                    </div>


                    <div className="p-6 space-y-7">

                        {/* Personal Information */}
                        <section>

                            <div className="flex items-center gap-2 mb-4">

                                <UserRound size={19} className="text-blue-600" />

                                <h3 className="font-semibold text-gray-900">
                                    Personal Information
                                </h3>

                            </div>

                            <label
                                htmlFor="name"
                                className="block text-sm font-medium text-gray-700 mb-2"
                            >
                                Your name
                            </label>

                            <input
                                type="text"
                                id="name"
                                name="name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="Enter your full name"
                                required
                                className={inputClass}
                            />

                        </section>


                        {/* Activation Phrase */}
                        <section className="border border-blue-100 bg-blue-50/50 rounded-xl p-4">

                            <div className="flex items-center gap-2 mb-4">

                                <KeyRound size={19} className="text-blue-600" />

                                <h3 className="font-semibold text-gray-900">
                                    Activation Phrase
                                </h3>

                            </div>

                            <label
                                htmlFor="phrase"
                                className="block text-sm font-medium text-gray-700 mb-2"
                            >
                                Your personal activation phrase
                            </label>

                            <input
                                type="text"
                                id="phrase"
                                name="phrase"
                                value={phrase}
                                onChange={(e) => setPhrase(e.target.value)}
                                placeholder="e.g. हेलो आंचल"
                                required
                                className={inputClass}
                            />

                            <p className="text-xs text-gray-500 mt-2">
                                Say this phrase to activate Aanchal's safety assistance.
                            </p>

                        </section>


                        {/* Trusted Contacts */}
                        <section>

                            <div className="flex items-center justify-between mb-4">

                                <div className="flex items-center gap-2">

                                    <Users size={19} className="text-blue-600" />

                                    <h3 className="font-semibold text-gray-900">
                                        Trusted Contacts
                                    </h3>

                                </div>

                                <span className="text-xs text-gray-500">
                                    {contacts.length} contacts
                                </span>

                            </div>

                            <p className="text-sm text-gray-500 mb-4">
                                Add people Aanchal can help you reach during an emergency.
                            </p>


                            <div className="space-y-4">

                                {contacts.map((contact, index) => (

                                    <div
                                        key={index}
                                        className="border border-gray-200 rounded-xl p-4 bg-white"
                                    >

                                        <div className="flex items-center justify-between mb-4">

                                            <h4 className="font-semibold text-sm text-gray-800">
                                                Contact {index + 1}
                                            </h4>

                                            <button
                                                type="button"
                                                onClick={() => removeContact(index)}
                                                aria-label={`Remove contact ${index + 1}`}
                                                className="p-2 rounded-lg text-red-500 hover:bg-red-50 transition cursor-pointer"
                                            >
                                                <Trash2 size={17} />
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
                                            onChange={(e) =>
                                                updateContact(index, "name", e.target.value)
                                            }
                                            placeholder="e.g. Rahul"
                                            required
                                            className={inputClass}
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
                                            value={contact.phonenumber}
                                            onChange={(e) =>
                                                updateContact(index, "phonenumber", e.target.value)
                                            }
                                            placeholder="Enter phone number"
                                            required
                                            className={inputClass}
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
                                            onChange={(e) =>
                                                updateContact(index, "relationship", e.target.value)
                                            }
                                            placeholder="e.g. Brother, Mother, Friend"
                                            className={inputClass}
                                        />

                                    </div>

                                ))}

                            </div>


                            <button
                                type="button"
                                onClick={addContact}
                                className="w-full mt-4 flex items-center justify-center gap-2 py-3 rounded-xl border border-dashed border-blue-300 text-blue-700 font-medium text-sm hover:bg-blue-50 transition cursor-pointer"
                            >

                                <Plus size={18} />

                                Add Trusted Contact

                            </button>

                        </section>


                        {/* Preferred Language */}
                        <section>

                            <div className="flex items-center gap-2 mb-4">

                                <Globe size={19} className="text-blue-600" />

                                <h3 className="font-semibold text-gray-900">
                                    Preferred Language
                                </h3>

                            </div>

                            <div className="grid grid-cols-3 gap-2">

                                {["Hindi", "English", "Hinglish"].map((item) => (

                                    <label
                                        key={item}
                                        className={`flex items-center justify-center gap-2 p-3 rounded-xl border cursor-pointer text-sm transition ${
                                            language === item
                                                ? "border-blue-500 bg-blue-50 text-blue-700"
                                                : "border-gray-200 text-gray-600 hover:bg-gray-50"
                                        }`}
                                    >

                                        <input
                                            type="radio"
                                            name="language"
                                            value={item}
                                            checked={language === item}
                                            onChange={() => setLanguage(item)}
                                            className="accent-blue-600"
                                        />

                                        {item}

                                    </label>

                                ))}

                            </div>

                        </section>


                        {/* Location Sharing */}
                        <section className="border border-gray-200 rounded-xl p-4">

                            <div className="flex gap-3">

                                <div className="w-10 h-10 shrink-0 rounded-lg bg-green-50 flex items-center justify-center">

                                    <MapPin size={20} className="text-green-600" />

                                </div>

                                <div className="flex-1">

                                    <h3 className="font-semibold text-sm text-gray-900">
                                        Location Sharing
                                    </h3>

                                    <p className="text-xs text-gray-500 mt-1">
                                        Allow location sharing when you request help.
                                    </p>

                                </div>

                                <input
                                    type="checkbox"
                                    id="location-share"
                                    name="locationShare"
                                    checked={locationShare}
                                    onChange={(e) => setLocationShare(e.target.checked)}
                                    className="w-5 h-5 mt-1 accent-blue-600 cursor-pointer"
                                />

                            </div>

                        </section>


                        {/* Save Button */}
                        <button
                            type="submit"
                            className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3.5 rounded-xl transition duration-200 shadow-sm cursor-pointer"
                        >

                            <ShieldCheck size={19} />

                            Save My Preferences

                        </button>

                        <p className="text-center text-xs text-gray-400">
                            Your preferences are stored locally on this device.
                        </p>

                    </div>

                </form>

            </div>

        </div>
    );
}
