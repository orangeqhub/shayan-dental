import { useState } from 'react';
import emailjs from '@emailjs/browser';
import { FaPaperPlane } from 'react-icons/fa';
import Toast from '../Toast/Toast';
import {
  emailjsConfig,
  isEmailjsConfigured,
  buildEmailTemplateParams,
} from '../../config/emailjs';
import styles from './ContactForm.module.scss';

const initialForm = {
  fullName: '',
  email: '',
  phone: '',
  subject: '',
  message: '',
};

const ContactForm = () => {
  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [toast, setToast] = useState({ visible: false, message: '', type: 'success' });

  const validate = () => {
    const newErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^[+\d\s()-]{10,}$/.test(formData.phone)) {
      newErrors.phone = 'Please enter a valid phone number';
    }

    if (!formData.subject.trim()) {
      newErrors.subject = 'Subject is required';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const showToast = (message, type) => {
    setToast({ visible: true, message, type });
    setTimeout(() => setToast((prev) => ({ ...prev, visible: false })), 5000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    if (!isEmailjsConfigured()) {
      showToast(
        'Email service is not configured. Please contact the clinic directly.',
        'error'
      );
      return;
    }

    setIsSubmitting(true);

    const templateParams = buildEmailTemplateParams(formData);

    console.group('Contact Form Submission');
    console.log('Form Data:', formData);
    console.log('EmailJS Config:', {
      serviceId: emailjsConfig.serviceId,
      templateId: emailjsConfig.templateId,
      toEmail: emailjsConfig.toEmail,
    });
    console.log('Template Params:', templateParams);
    console.groupEnd();

    try {
      const response = await emailjs.send(
        emailjsConfig.serviceId,
        emailjsConfig.templateId,
        templateParams,
        { publicKey: emailjsConfig.publicKey }
      );

      console.log('EmailJS Response:', response);

      if (response.status === 200) {
        showToast('Your request has been submitted successfully.', 'success');
        setFormData(initialForm);
      } else {
        throw new Error(response.text || 'Unexpected response from email service.');
      }
    } catch (error) {
      console.error('EmailJS error:', error);
      console.error('Failed payload:', { formData, templateParams });

      const apiMessage =
        error?.text ||
        error?.message ||
        'Failed to submit your request. Please try again or contact us directly.';

      showToast(apiMessage, 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <form className={styles.form} onSubmit={handleSubmit} noValidate>
        <div className={styles.row}>
          <div className={styles.field}>
            <label htmlFor="fullName">Full Name *</label>
            <input
              type="text"
              id="fullName"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="Enter your full name"
              className={errors.fullName ? styles.error : ''}
            />
            {errors.fullName && <span className={styles.errorMsg}>{errors.fullName}</span>}
          </div>

          <div className={styles.field}>
            <label htmlFor="email">Email *</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              className={errors.email ? styles.error : ''}
            />
            {errors.email && <span className={styles.errorMsg}>{errors.email}</span>}
          </div>
        </div>

        <div className={styles.row}>
          <div className={styles.field}>
            <label htmlFor="phone">Phone Number *</label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Enter your phone number"
              className={errors.phone ? styles.error : ''}
            />
            {errors.phone && <span className={styles.errorMsg}>{errors.phone}</span>}
          </div>

          <div className={styles.field}>
            <label htmlFor="subject">Subject *</label>
            <input
              type="text"
              id="subject"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              placeholder="Enter subject"
              className={errors.subject ? styles.error : ''}
            />
            {errors.subject && <span className={styles.errorMsg}>{errors.subject}</span>}
          </div>
        </div>

        <div className={styles.field}>
          <label htmlFor="message">Message *</label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="Tell us about your orthodontic needs..."
            rows={5}
            className={errors.message ? styles.error : ''}
          />
          {errors.message && <span className={styles.errorMsg}>{errors.message}</span>}
        </div>

        <button type="submit" className={styles.submitBtn} disabled={isSubmitting}>
          {isSubmitting ? 'Sending...' : 'Send Message'}
          {!isSubmitting && <FaPaperPlane />}
        </button>
      </form>

      <Toast
        message={toast.message}
        type={toast.type}
        isVisible={toast.visible}
        onClose={() => setToast((prev) => ({ ...prev, visible: false }))}
      />
    </>
  );
};

export default ContactForm;
