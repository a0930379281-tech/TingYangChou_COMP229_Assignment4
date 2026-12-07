
import { useState } from "react";

// Contact page - COMP229 Assignment 3
// React form with state management and backend API integration.

function Contact() {
    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        phone: "",
        email: "",
        message: ""
    });

    const [submitStatus, setSubmitStatus] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    // Update form state whenever the user enters information
    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData((previousData) => ({
            ...previousData,
            [name]: value
        }));

        setSubmitStatus("");
    };

    // Submit contact information to the backend
    const handleSubmit = async (event) => {
        event.preventDefault();

        if (isSubmitting) return;

        setIsSubmitting(true);
        setIsSuccess(false);
        setSubmitStatus("Sending your message...");

        try {
            const contactData = {
                firstname: formData.firstName.trim(),
                lastname: formData.lastName.trim(),
                phone: formData.phone.trim(),
                email: formData.email.trim(),
                message: formData.message.trim()
            };

            const response = await fetch("/api/contacts", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(contactData)
            });

            if (!response.ok) {
                let errorMessage = "Unable to save your message.";

                try {
                    const errorData = await response.json();
                    errorMessage =
                        errorData.message ||
                        errorData.error ||
                        errorMessage;
                } catch {
                    // Use the default error message
                }

                throw new Error(errorMessage);
            }

            setIsSuccess(true);
            setSubmitStatus(
                "Your contact information was saved successfully. Thank you!"
            );

            setFormData({
                firstName: "",
                lastName: "",
                phone: "",
                email: "",
                message: ""
            });

        } catch (error) {
            setIsSuccess(false);
            setSubmitStatus(
                (error.message || "An unexpected error occurred.") +
                " Please try again later."
            );

            console.error("Contact submission error:", error);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <main className="contact-page">

            <section className="contact-header">
                <p className="section-label">LET'S CONNECT</p>

                <h1>Contact Me</h1>

                <p>
                    If you would like to discuss a project,
                    opportunity, or collaboration,
                    feel free to send me a message.
                </p>
            </section>

            <section className="contact-container">

                <div className="contact-information">
                    <h2>Contact Information</h2>

                    <p>
                        <strong>Name:</strong> Ting-Yang Chou
                    </p>

                    <p>
                        <strong>Location:</strong> Toronto, Ontario, Canada
                    </p>

                    <p>
                        <strong>Email:</strong>{" "}
                        tchou3@my.centennialcollege.ca
                    </p>
                </div>

                <form
                    className="contact-form"
                    onSubmit={handleSubmit}
                >

                    <div className="form-group">
                        <label htmlFor="firstName">
                            First Name
                        </label>

                        <input
                            type="text"
                            id="firstName"
                            name="firstName"
                            value={formData.firstName}
                            onChange={handleChange}
                            required
                            disabled={isSubmitting}
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="lastName">
                            Last Name
                        </label>

                        <input
                            type="text"
                            id="lastName"
                            name="lastName"
                            value={formData.lastName}
                            onChange={handleChange}
                            required
                            disabled={isSubmitting}
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="phone">
                            Contact Number
                        </label>

                        <input
                            type="tel"
                            id="phone"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            required
                            disabled={isSubmitting}
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="email">
                            Email Address
                        </label>

                        <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            disabled={isSubmitting}
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="message">
                            Message
                        </label>

                        <textarea
                            id="message"
                            name="message"
                            rows="6"
                            value={formData.message}
                            onChange={handleChange}
                            required
                            disabled={isSubmitting}
                        />
                    </div>

                    {submitStatus && (
                        <p
                            role="status"
                            aria-live="polite"
                            style={{
                                color: isSuccess
                                    ? "#15803d"
                                    : isSubmitting
                                        ? "#2563eb"
                                        : "#dc2626",
                                backgroundColor: isSuccess
                                    ? "#dcfce7"
                                    : isSubmitting
                                        ? "#dbeafe"
                                        : "#fee2e2",
                                padding: "12px 16px",
                                borderRadius: "8px",
                                fontSize: "15px",
                                fontWeight: "600",
                                marginBottom: "15px"
                            }}
                        >
                            {submitStatus}
                        </p>
                    )}

                    <button
                        type="submit"
                        className="primary-button"
                        disabled={isSubmitting}
                    >
                        {isSubmitting
                            ? "Sending..."
                            : "Send Message"}
                    </button>

                </form>

            </section>

        </main>
    );
}

export default Contact;
