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
      from: `${name} <${fromEmail}>`,
      to: [toEmail],
      subject: `[Website Contact] ${subject} - from ${email}`,
      replyTo: email,
      html: `<div style="font-family: Arial, sans-serif; padding: 20px; background: #f5f5f5;">
        <div style="background: white; padding: 20px; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
          <h2 style="color: #fe0266; margin-top: 0;">New Contact Form Submission</h2>
          <div style="margin: 20px 0; padding: 15px; background: #f9f9f9; border-left: 4px solid #fe0266;">
            <p style="margin: 5px 0;"><strong>From:</strong> ${name}</p>
            <p style="margin: 5px 0;"><strong>Email:</strong> <a href="mailto:${email}" style="color: #fe0266;">${email}</a></p>
            <p style="margin: 5px 0;"><strong>Subject:</strong> ${subject}</p>
          </div>
          <div style="margin-top: 20px;">
            <strong>Message:</strong>
            <p style="margin-top: 10px; line-height: 1.6;">${message.replace(/\n/g, '<br>')}</p>
          </div>
        </div>
      </div>`,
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
