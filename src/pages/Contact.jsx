import { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const contactInfo = {
    email: 'muhammadalisajjadakhunzada@gmail.com',
    github: 'https://github.com/Muhammadali0202',
    linkedin: 'https://www.linkedin.com/in/muhammad-ali-183060201/',
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required.';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = 'Please enter a valid email address.';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required.';
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
    } else {
      setErrors({});
      setIsSubmitted(true);
      setFormData({ name: '', email: '', message: '' });
    }
  };

  return (
    <main className="page-content">
      <header className="page-header">
        <h1>Contact</h1>
        <p>Have a question, project inquiry, or collaboration opportunity? Let’s connect!</p>
      </header>

      <div className="contact-container">
        {/* Direct Contact & Social Links */}
        <aside className="contact-info-card">
          <h2>Direct Contact</h2>
          <p className="contact-subtext">Feel free to reach out via email or connect on social platforms.</p>
          
          <ul className="contact-links-list">
            <li>
              <span className="contact-label">Email:</span>
              <a href={`mailto:${contactInfo.email}`} className="contact-link">
                {contactInfo.email}
              </a>
            </li>
            <li>
              <span className="contact-label">GitHub:</span>
              <a
                href={contactInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-link"
              >
                github.com/Muhammadali0202
              </a>
            </li>
            <li>
              <span className="contact-label">LinkedIn:</span>
              <a
                href={contactInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-link"
              >
                linkedin.com/in/muhammad-ali
              </a>
            </li>
          </ul>
        </aside>

        {/* Contact Form */}
        <section className="contact-form-wrapper" aria-label="Send a message">
          <h2>Send a Message</h2>
          {isSubmitted ? (
            <div className="success-banner" role="alert" aria-live="polite">
              <h2>Message Sent!</h2>
              <p>Thank you for reaching out, Muhammad Ali will get back to you soon.</p>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setIsSubmitted(false)}
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              <div className="form-group">
                <label htmlFor="name">Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className={errors.name ? 'input-error' : ''}
                  placeholder="Your Name"
                  aria-required="true"
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? 'name-error' : undefined}
                />
                {errors.name && (
                  <span id="name-error" className="error-text" role="alert">
                    {errors.name}
                  </span>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="email">Email *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={errors.email ? 'input-error' : ''}
                  placeholder="your.email@example.com"
                  aria-required="true"
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? 'email-error' : undefined}
                />
                {errors.email && (
                  <span id="email-error" className="error-text" role="alert">
                    {errors.email}
                  </span>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="message">Message *</label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  className={errors.message ? 'input-error' : ''}
                  placeholder="Write your message here..."
                  aria-required="true"
                  aria-invalid={!!errors.message}
                  aria-describedby={errors.message ? 'message-error' : undefined}
                ></textarea>
                {errors.message && (
                  <span id="message-error" className="error-text" role="alert">
                    {errors.message}
                  </span>
                )}
              </div>

              <button type="submit" className="btn">
                Send Message
              </button>
            </form>
          )}
        </section>
      </div>
    </main>
  );
}
