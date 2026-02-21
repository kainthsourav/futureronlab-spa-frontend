const { Resend } = require('resend');

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function json(statusCode, payload) {
  return {
    statusCode,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  };
}

function sanitize(value) {
  return typeof value === 'string' ? value.trim() : '';
}

exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') {
    return json(405, { error: 'Method not allowed' });
  }

  let body;
  try {
    body = JSON.parse(event.body ?? '{}');
  } catch {
    return json(400, { error: 'Invalid request body' });
  }

  const name = sanitize(body.name);
  const email = sanitize(body.email);
  const subject = sanitize(body.subject);
  const message = sanitize(body.message);

  if (!name || !email || !subject || !message) {
    return json(400, { error: 'All fields are required' });
  }

  if (!EMAIL_REGEX.test(email)) {
    return json(400, { error: 'Invalid email address' });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL || 'contact@futuronlabs.com';
  const fromEmail = process.env.CONTACT_FROM_EMAIL;

  console.log('Environment check:', {
    hasApiKey: !!apiKey,
    hasFromEmail: !!fromEmail,
    toEmail,
  });

  if (!apiKey || !fromEmail) {
    console.error('Missing configuration:', { hasApiKey: !!apiKey, hasFromEmail: !!fromEmail });
    return json(500, { error: 'Email service is not configured' });
  }

  const resend = new Resend(apiKey);

  try {
    console.log('Sending email from', fromEmail, 'to', toEmail);
    const { data, error } = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      subject: `[Website Contact] ${subject}`,
      replyTo: email,
      html: `<p><strong>Name:</strong> ${name}</p><p><strong>Email:</strong> ${email}</p><p><strong>Subject:</strong> ${subject}</p><p><strong>Message:</strong></p><p>${message.replace(/\n/g, '<br>')}</p>`,
    });

    if (error) {
      console.error('Resend error:', error);
      return json(502, { error: 'Failed to send email', providerError: error.message });
    }
    console.log('Email sent successfully:', data);
  } catch (err) {
    console.error('Exception sending email:', err);
    return json(502, { error: 'Failed to send email' });
  }

  return json(200, { success: true });
};
