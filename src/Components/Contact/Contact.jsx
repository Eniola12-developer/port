import React, { useRef } from 'react';
import emailjs from 'emailjs-com';
import './Contact.css';

const Contact = () => {
  const formRef = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        'service_hbwuyk9',     // ✅ your service ID (already created)
        'template_xxxxx',      // ✅ replace with your real Template ID
        formRef.current,
        'YOUR_PUBLIC_KEY'      // ✅ replace with your Public Key from EmailJS
      )
      .then(
        (result) => {
          console.log('SUCCESS!', result.text);
          alert('Message sent successfully!');
          formRef.current.reset();
        },
        (error) => {
          console.error('FAILED...', error.text);
          alert('Failed to send message, please try again.');
        }
      );
  };

  return (
    <div className="contact-form" id="contact">
      <form ref={formRef} onSubmit={sendEmail}>
        <h2>Contact Me</h2>
        <p>Send a message, let's talk business</p>

        <div>
          <label htmlFor="firstName">Full Name *</label>
          <div className="names">
            <input type="text" name="firstName" placeholder="First Name" required />
            <input type="text" name="lastName" placeholder="Last Name" required />
          </div>
        </div>

        <div>
          <label htmlFor="email">E-mail *</label>
          <input type="email" name="email" placeholder="example@example.com" required />
        </div>

        <div>
          <label htmlFor="message">Message *</label>
          <textarea name="message" required />
        </div>

        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default Contact;
