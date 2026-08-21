import React, { useState } from "react";

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState(null); // null | 'sending' | 'success' | 'error'

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    if (!form.name || !form.email || !form.subject || !form.message) {
      setStatus("empty");
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (res.ok) {
        setStatus("success");
        setForm({ name: "", email: "", subject: "", message: "" });
      } else {
        setStatus("error");
        console.error(data.error);
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <div className="contact" id="contact">
      <div className="contact-container">
        <p className="eyebrow center">Let's work together</p>
        <h2 className="cont-head">Get In Touch</h2>

        <p className="cont-p">
          Have a project in mind or want to collaborate? I'd love to hear from you.
          Send me a message and I'll respond as soon as possible.
        </p>

        {status === "success" && (
          <div className="form-status success">✓ Message sent! I'll get back to you soon.</div>
        )}
        {status === "error" && (
          <div className="form-status error">✗ Something went wrong. Please try again.</div>
        )}
        {status === "empty" && (
          <div className="form-status error">✗ Please fill in all fields.</div>
        )}

        <input
          type="text"
          name="name"
          placeholder="Your Full Name"
          value={form.name}
          onChange={handleChange}
        />
        <input
          type="email"
          name="email"
          placeholder="Your.email@example.com"
          value={form.email}
          onChange={handleChange}
        />
        <input
          type="text"
          name="subject"
          placeholder="What would you like to discuss"
          value={form.subject}
          onChange={handleChange}
        />

        <textarea
          name="message"
          placeholder="Tell me about your project, ideas, or how I can help you"
          value={form.message}
          onChange={handleChange}
        ></textarea>

        <button onClick={handleSubmit} disabled={status === "sending"}>
          {status === "sending" ? "Sending..." : "Send Message"}
        </button>

        <div className="contact-icons">
          <a href="https://github.com/Thinesh-Thina" target="_blank" rel="noopener noreferrer">
            <i className="fa-brands fa-github"></i>
          </a>
          <a href="https://linkedin.com/in/thinesh-thina-s-8965aa2a1" target="_blank" rel="noopener noreferrer">
            <i className="fa-brands fa-linkedin"></i>
          </a>
          <a href="mailto:thineshthinasankar@gmail.com">
            <i className="fa-solid fa-envelope"></i>
          </a>
        </div>
      </div>
    </div>
  );
}

export default Contact;
