import { MapPin, Phone, Mail } from 'lucide-react';
import './Contact.css';

const Contact = () => {
  return (
    <div className="contact-page container section-padding">
      <div className="contact-header">
        <h1 className="section-title">Get in Touch</h1>
        <p>Whether you have a question about our sarees, need assistance with your order, or just want to say hello, we'd love to hear from you.</p>
      </div>

      <div className="contact-content">
        <div className="contact-info-cards">
          <div className="contact-card">
            <div className="icon-wrapper">
              <MapPin size={32} />
            </div>
            <h3>Visit Us</h3>
            <p>123 Heritage Weavers District</p>
            <p>Varanasi, UP 221001, India</p>
          </div>
          <div className="contact-card">
            <div className="icon-wrapper">
              <Phone size={32} />
            </div>
            <h3>Call Us</h3>
            <p>+91 98765 43210</p>
            <p>Mon-Sat, 10am - 7pm IST</p>
          </div>
          <div className="contact-card">
            <div className="icon-wrapper">
              <Mail size={32} />
            </div>
            <h3>Email Us</h3>
            <p>hello@sutrangisilks.com</p>
            <p>support@sutrangisilks.com</p>
          </div>
        </div>

        <div className="contact-form-container">
          <h2>Send a Message</h2>
          <form className="contact-form" onSubmit={(e) => { e.preventDefault(); alert('Message sent!'); }}>
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input type="text" id="name" required />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input type="email" id="email" required />
            </div>
            <div className="form-group">
              <label htmlFor="subject">Subject</label>
              <input type="text" id="subject" required />
            </div>
            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea id="message" rows="5" required></textarea>
            </div>
            <button type="submit" className="btn btn-primary" style={{width: '100%'}}>Send Message</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
