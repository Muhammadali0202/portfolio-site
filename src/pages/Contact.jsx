import { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState('');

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

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);
    setSubmitError('');

    try {
      // Direct Email Dispatch via FormSubmit service
      const response = await fetch('https://formsubmit.co/ajax/muhammadalisajjadakhunzada@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
          _subject: `New Portfolio Inquiry from ${formData.name}`,
        }),
      });

      if (response.ok) {
        setIsSubmitted(true);
        setFormData({ name: '', email: '', message: '' });
      } else {
        setSubmitError('Failed to dispatch email. Please try emailing directly.');
      }
    } catch (err) {
      setSubmitError('Network error. Please try emailing directly.');
    } finally {
      setIsSubmitting(false);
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
              <h2>Message Sent Directly!</h2>
              <p>Thank you for reaching out, your message has been delivered directly to Muhammad Ali&apos;s inbox.</p>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setIsSubmitted(false)}
                style={{ marginTop: '1rem' }}
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              {submitError && (
                <div className="error-banner" style={{ color: '#ef4444', marginBottom: '1rem' }}>
                  {submitError}
                </div>
              )}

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

              <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
                {isSubmitting ? 'Sending Email...' : 'Send Message'}
              </button>
            </form>
          )}
        </section>
      </div>
    </main>
  );
}
