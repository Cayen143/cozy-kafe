import React, { useState } from "react";

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [feedback, setFeedback] = useState("");

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
    setFeedback("");
  };

  function handleSubmit(event) {
    event.preventDefault();
    const cleanName = form.name.trim();
    const cleanMessage = form.message.trim();
    const emailIsValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email);

    if (!cleanName || !cleanMessage || !emailIsValid) {
      setFeedback("Please complete all fields and enter a valid email address.");
      return;
    }
    setFeedback(`Thanks, ${cleanName}! Your sample message is ready. This demo does not send data.`);
    setForm({ name: "", email: "", message: "" });
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      <label>Your name<input name="name" value={form.name} onChange={handleChange} placeholder="e.g. Alex" /></label>
      <label>Email address<input name="email" type="email" value={form.email} onChange={handleChange} placeholder="you@example.com" /></label>
      <label>Your message<textarea name="message" rows="3" value={form.message} onChange={handleChange} placeholder="Say hello..." /></label>
      <button className="button button-dark" type="submit">Send a little note <span>↗</span></button>
      {feedback && <p className="form-feedback" role="status">{feedback}</p>}
      <small className="form-note">Demo form only — no information is sent or stored.</small>
    </form>
  );
}
