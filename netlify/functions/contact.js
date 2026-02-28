const { Resend } = require('resend');

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_NAME_LENGTH = 100;
const MAX_EMAIL_LENGTH = 255;
const MAX_SUBJECT_LENGTH = 200;
const MAX_MESSAGE_LENGTH = 5000;
const RATE_LIMIT_WINDOW = 60000; // 1 minute
const MAX_REQUESTS_PER_WINDOW = 3;

// In-memory rate limiting (for simple protection)
const rateLimitMap = new Map();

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

function escapeHtml(text) {
  const map = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;'
  };
  return text.replace(/[&<>"']/g, (m) => map[m]);
}

function checkRateLimit(identifier) {
  const now = Date.now();

  for (const [key, value] of rateLimitMap.entries()) {
    if (now > value.resetAt) {
      rateLimitMap.delete(key);
    }
  }

  const record = rateLimitMap.get(identifier);
  
  if (!record) {
    rateLimitMap.set(identifier, { count: 1, resetAt: now + RATE_LIMIT_WINDOW });
    return true;
  }
  
  if (now > record.resetAt) {
    rateLimitMap.set(identifier, { count: 1, resetAt: now + RATE_LIMIT_WINDOW });
    return true;
  }
  
  if (record.count >= MAX_REQUESTS_PER_WINDOW) {
    return false;
  }
  
  record.count++;
  return true;
}

function getClientIp(event) {
  const headers = event.headers || {};
  const forwardedFor = headers['x-forwarded-for'] || headers['X-Forwarded-For'] || '';
  const firstForwardedIp = sanitize(forwardedFor.split(',')[0] || '');

  return firstForwardedIp || sanitize(headers['client-ip'] || headers['Client-Ip'] || '') || 'unknown';
}

exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') {
    return json(405, { error: 'Method not allowed' });
  }

  // Rate limiting
  const clientIp = getClientIp(event);
  if (!checkRateLimit(clientIp)) {
    return json(429, { error: 'Too many requests. Please try again later.' });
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
  const honeypot = sanitize(body.website); // Honeypot field

  // Honeypot spam protection
  if (honeypot) {
    return json(200, { success: true }); // Fake success for bots
  }

  if (!name || !email || !subject || !message) {
    return json(400, { error: 'All fields are required' });
  }

  // Input length validation
  if (name.length > MAX_NAME_LENGTH) {
    return json(400, { error: 'Name is too long' });
  }
  if (email.length > MAX_EMAIL_LENGTH) {
    return json(400, { error: 'Email is too long' });
  }
  if (subject.length > MAX_SUBJECT_LENGTH) {
    return json(400, { error: 'Subject is too long' });
  }
  if (message.length > MAX_MESSAGE_LENGTH) {
    return json(400, { error: 'Message is too long' });
  }

  if (!EMAIL_REGEX.test(email)) {
    return json(400, { error: 'Invalid email address' });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL || 'contact@futuronlabs.com';
  const fromEmail = process.env.CONTACT_FROM_EMAIL;

  if (!apiKey || !fromEmail) {
    return json(500, { error: 'Email service is not configured' });
  }

  const resend = new Resend(apiKey);

  // Escape HTML to prevent XSS
  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeSubject = escapeHtml(subject);
  const safeMessage = escapeHtml(message).replace(/\n/g, '<br>');

  try {
    const { data, error } = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      subject: `[Website Contact] ${safeSubject} - from ${safeEmail}`,
      replyTo: `${safeName} <${email}>`,
      html: `<div style="font-family: Arial, sans-serif; padding: 20px; background: #f5f5f5;">
        <div style="background: white; padding: 20px; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
          <h2 style="color: #fe0266; margin-top: 0;">New Contact Form Submission</h2>
          <div style="margin: 20px 0; padding: 15px; background: #f9f9f9; border-left: 4px solid #fe0266;">
            <p style="margin: 5px 0;"><strong>From:</strong> ${safeName}</p>
            <p style="margin: 5px 0;"><strong>Email:</strong> <a href="mailto:${email}" style="color: #fe0266;">${safeEmail}</a></p>
            <p style="margin: 5px 0;"><strong>Subject:</strong> ${safeSubject}</p>
          </div>
          <div style="margin-top: 20px;">
            <strong>Message:</strong>
            <p style="margin-top: 10px; line-height: 1.6;">${safeMessage}</p>
          </div>
        </div>
      </div>`,
    });

    if (error) {
      return json(502, { error: 'Failed to send email' });
    }
  } catch (err) {
    return json(502, { error: 'Failed to send email' });
  }

  return json(200, { success: true });
};
