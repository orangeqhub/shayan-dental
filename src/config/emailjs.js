const trim = (value) => (value || '').trim();

export const emailjsConfig = {
  serviceId: trim(import.meta.env.VITE_EMAILJS_SERVICE_ID) || 'service_buch7ip',
  templateId: trim(import.meta.env.VITE_EMAILJS_TEMPLATE_ID) || 'template_199hc7i',
  publicKey: trim(import.meta.env.VITE_EMAILJS_PUBLIC_KEY) || '-po0cc-reQXp5z0WN',
  toEmail: trim(import.meta.env.VITE_EMAILJS_TO_EMAIL) || 'shayansaligndental@gmail.com',
};

export const isEmailjsConfigured = () =>
  Boolean(emailjsConfig.serviceId && emailjsConfig.templateId && emailjsConfig.publicKey);

export const buildEmailTemplateParams = (formData) => {
  const fullName = trim(formData.fullName);
  const email = trim(formData.email);
  const phone = trim(formData.phone);
  const subject = trim(formData.subject);
  const message = trim(formData.message);

  const formattedMessage = [
    'New Consultation Request',
    '',
    `Full Name: ${fullName}`,
    `Email: ${email}`,
    `Phone: ${phone}`,
    `Subject: ${subject}`,
    '',
    'Message:',
    message,
  ].join('\n');

  return {
    to_email: emailjsConfig.toEmail,
    to_name: 'Dr. Salimiah MDS',
    from_name: fullName,
    user_name: fullName,
    name: fullName,
    from_email: email,
    user_email: email,
    email: email,
    reply_to: email,
    phone,
    user_phone: phone,
    phone_number: phone,
    user_subject: subject,
    form_subject: subject,
    title: subject,
    subject: `New Consultation Request - ${subject}`,
    message: formattedMessage,
    user_message: message,
    email_body: formattedMessage,
    full_details: formattedMessage,
  };
};
