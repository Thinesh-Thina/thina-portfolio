import React from "react";

function Contact() {
  return (
    <div className="contact" id="contact">
      <div className="contact-container">
        <h1 className="cont-head">Get In Touch</h1>

        <p className="cont-p">
          Have a project in mind or want to collaborate? I'd love to hear from you.
          Send me a message and I'll respond as soon as possible.
        </p>

        <input type="text" placeholder="Your Full Name" />
        <input type="email" placeholder="Your.email@example.com" />
        <input type="text" placeholder="What would you like to discuss" />

        <textarea placeholder="Tell me about your project, ideas, or how I can help you"></textarea>

        <button>Send Message</button>

        <div className="contact-icons">
          <a href="https://github.com/YOURUSERNAME" target="_blank" rel="noopener noreferrer">
            <i className="fa-brands fa-github"></i>
          </a>

          <a href="https://linkedin.com/in/thinesh-thina-s-8965aa2a1" target="_blank" rel="noopener noreferrer">
            <i className="fa-brands fa-linkedin"></i>
          </a>

          <a href="mailto:deenadheena212@gmail.com">
            <i className="fa-solid fa-envelope"></i>
          </a>
        </div>
      </div>
    </div>
  );
}

export default Contact;