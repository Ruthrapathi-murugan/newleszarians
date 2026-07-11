import { useState } from 'react';
import axios from 'axios';

function Contact() {
  const [form, setForm] = useState({ name: '', email: '', company: '', message: '' });
  const [status, setStatus] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('Sending your message...');
    try {
      const response = await axios.post('/api/contact', form);
      setStatus(response.data.message);
      setForm({ name: '', email: '', company: '', message: '' });
    } catch (error) {
      setStatus(error.response?.data?.message || 'Something went wrong.');
    }
  };

  return (
    <section className="page contact-page">
      <div>
        <h2>Contact Leszarians</h2>
        <p>Let’s discuss your next research or development challenge.</p>
      </div>
      <form className="contact-form" onSubmit={handleSubmit}>
        <input name="name" value={form.name} onChange={handleChange} placeholder="Your Name" required />
        <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="Email" required />
        <input name="company" value={form.company} onChange={handleChange} placeholder="Company" />
        <textarea name="message" value={form.message} onChange={handleChange} placeholder="Tell us about your needs" rows="5" required />
        <button className="btn btn-primary" type="submit">Send Inquiry</button>
        {status ? <p className="status-msg">{status}</p> : null}
      </form>
    </section>
  );
}

export default Contact;
