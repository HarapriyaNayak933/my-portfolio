// src/components/Contact.js
import React, { useState } from "react";
import "./Contact.css";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    // TODO: add your Google Apps Script URL here later
    const scriptURL = "https://script.google.com/macros/s/AKfycbwesJzdkdcOCa-2_xxx3VdLi-JpD9sX4pQ0s3QGrLsWOQKgGPOUfXptX7-5LkYaMpTl/exec";

    try {
      await fetch(scriptURL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });

      alert("Message sent!");
      setName("");
      setEmail("");
      setMessage("");
    } catch (err) {
      alert("Something went wrong. Please try again.");
    }
  };

  return (
    <section id="contact" className="contact-container">
      <h2 className="contact-title">Contact Me</h2>

      <form className="contact-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Your Name"
          value={name}
          name="name"
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input
          type="email"
          placeholder="Your Email"
          value={email}
          name="email"
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <textarea
          placeholder="Write your message..."
          value={message}
          name="message"
          onChange={(e) => setMessage(e.target.value)}
          required
        />

        <button type="submit">Send Message</button>
      </form>
    </section>
  );
}
