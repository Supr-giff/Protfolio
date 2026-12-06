import { useState } from "react";

function ContactForm() {

    const [formData, setFormData] = useState({
        fullName: "",
        email: "",
        subject: "",
        message: ""
    });

    function handleNameChange(event) {
        setFormData(previousData => ({
            ...previousData,
            fullName: event.target.value
        }));
    }

    return (
        <form>
            <div>
                <label htmlFor="fullName">Full Name</label>
                <input
                    type="text"
                    id="fullName"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleNameChange}
                    required
                />
                <p>Current state: {formData.fullName}</p>
            </div>

            <div>
                <label htmlFor="email">Email</label>
                <input
                    type="email"
                    id="email"
                    name="email"
                    required
                />
            </div>

            <div>
                <label htmlFor="subject">Subject</label>
                <input
                    type="text"
                    id="subject"
                    name="subject"
                />
            </div>

            <div>
                <label htmlFor="message">Message</label>
                <textarea
                    id="message"
                    name="message"
                    required
                />
            </div>

            <div>
                <button type="submit">
                    Send Message
                </button>
            </div>
        </form>
    );
}

export default ContactForm;