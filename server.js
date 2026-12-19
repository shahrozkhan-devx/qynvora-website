import 'dotenv/config';
import express from 'express';
import { randomUUID } from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const app = express();
const rootDirectory = path.dirname(fileURLToPath(import.meta.url));
const rateLimitWindowMs = 15 * 60 * 1000;
const maxRequestsPerWindow = 5;
const requestCounts = new Map();
const validMarkets = new Set(['Pakistan', 'International']);
const validServices = new Set([
  'Web Development',
  'Custom Software',
  'AI & Automation',
  'Integration & Customization',
]);

app.disable('x-powered-by');
app.use(express.json({ limit: '10kb' }));

function rateLimitContact(req, res, next) {
  const now = Date.now();
  const ip = req.ip || req.socket.remoteAddress || 'unknown';
  const current = requestCounts.get(ip);

  if (!current || current.expiresAt <= now) {
    requestCounts.set(ip, { count: 1, expiresAt: now + rateLimitWindowMs });
    return next();
  }

  if (current.count >= maxRequestsPerWindow) {
    return res.status(429).json({
      error: 'Too many requests. Please wait a few minutes and try again.',
    });
  }

  current.count += 1;
  return next();
}

function getInquiry(body) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return { error: 'Please submit a valid inquiry.' };
  }

  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim() : '';
  const company = typeof body.company === 'string' ? body.company.trim() : '';
  const market = typeof body.market === 'string' ? body.market : '';
  const serviceArea = typeof body.serviceArea === 'string' ? body.serviceArea : '';
  const budgetRange = typeof body.budgetRange === 'string' ? body.budgetRange.trim() : '';
  const message = typeof body.message === 'string' ? body.message.trim() : '';
  const website = typeof body.website === 'string' ? body.website.trim() : '';

  if (website) {
    return { error: 'Please submit a valid inquiry.' };
  }
  if (name.length < 2 || name.length > 100) {
    return { error: 'Please enter a name between 2 and 100 characters.' };
  }
  if (
    email.length > 160 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    /[\r\n]/.test(email)
  ) {
    return { error: 'Please enter a valid email address.' };
  }
  if (company.length > 120) {
    return { error: 'Company name must be 120 characters or fewer.' };
  }
  if (!validMarkets.has(market) || !validServices.has(serviceArea)) {
    return { error: 'Please select a valid market and service.' };
  }
  if (!budgetRange || budgetRange.length > 60) {
    return { error: 'Please select a valid budget range.' };
  }
  if (message.length < 10 || message.length > 1200) {
    return { error: 'Please enter a project summary between 10 and 1,200 characters.' };
  }

  return {
    inquiry: { name, email, company, market, serviceArea, budgetRange, message },
  };
}

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[character]);
}

function createConfirmationEmail(inquiry, referenceId, contactEmail, websiteUrl) {
  const company = inquiry.company || 'Not provided';
  const websiteLine = websiteUrl || 'QYNVORA SOLUTIONS';
  const text = [
    `Dear ${inquiry.name},`,
    '',
    'Thank you for contacting QYNVORA SOLUTIONS!',
    '',
    "We're pleased to confirm that your inquiry has been successfully received by our team.",
    '',
    'Your Inquiry Details',
    `Reference ID: ${referenceId}`,
    `Market: ${inquiry.market}`,
    `Service: ${inquiry.serviceArea}`,
    `Estimated budget: ${inquiry.budgetRange}`,
    `Company: ${company}`,
    'Status: Successfully Received',
    '',
    'Project summary:',
    inquiry.message,
    '',
    'What happens next?',
    '1. Our team will review your requirements.',
    '2. We will contact you within one business day.',
    '3. We will discuss your project requirements and next steps.',
    '',
    'If you have any additional information about your project, simply reply to this email.',
    '',
    'Thank you for considering QYNVORA SOLUTIONS. We look forward to working with you!',
    '',
    'Best Regards,',
    '',
    'QYNVORA SOLUTIONS',
    'Software Development & Digital Solutions',
    '',
    `Email: ${contactEmail}`,
    `Website: ${websiteLine}`,
  ].join('\n');
  const html = `
    <div style="background:#f3f6fb;padding:32px 16px;font-family:Arial,Helvetica,sans-serif;color:#14213d">
      <div style="max-width:620px;margin:0 auto;background:#fff;border:1px solid #e3eaf3;border-radius:16px;overflow:hidden">
        <div style="background:#07162f;padding:30px 32px;color:#fff;border-bottom:3px solid #38bdf8">
          <p style="margin:0 0 8px;color:#5bc0eb;font-size:11px;font-weight:700;letter-spacing:1.6px">QYNVORA SOLUTIONS <span style="color:#9aabc1;font-weight:400">/ SOFTWARE &amp; DIGITAL</span></p>
          <h1 style="margin:0;font-size:23px;line-height:1.35">Your project inquiry is confirmed</h1>
          <p style="margin:8px 0 0;color:#c5d3e4;font-size:13px">A clear next step toward your digital solution.</p>
        </div>
        <div style="padding:30px 32px;line-height:1.65;font-size:15px">
          <p>Dear ${escapeHtml(inquiry.name)},</p>
          <p>Thank you for reaching out to <strong>QYNVORA SOLUTIONS</strong>. Your inquiry is now with our team, and we will review your requirements and follow up within one business day.</p>
          <h2 style="margin:24px 0 12px;font-size:16px">Your inquiry at a glance</h2>
          <table style="width:100%;border-collapse:collapse;background:#f6f9fc;border-radius:10px">
            <tr><td style="width:38%;padding:10px 14px;font-weight:700;color:#526174">Reference ID</td><td style="padding:10px 14px">${escapeHtml(referenceId)}</td></tr>
            <tr><td style="padding:10px 14px;font-weight:700;color:#526174">Market</td><td style="padding:10px 14px">${escapeHtml(inquiry.market)}</td></tr>
            <tr><td style="padding:10px 14px;font-weight:700;color:#526174">Service</td><td style="padding:10px 14px">${escapeHtml(inquiry.serviceArea)}</td></tr>
            <tr><td style="padding:10px 14px;font-weight:700;color:#526174">Estimated budget</td><td style="padding:10px 14px">${escapeHtml(inquiry.budgetRange)}</td></tr>
            <tr><td style="padding:10px 14px;font-weight:700;color:#526174">Company</td><td style="padding:10px 14px">${escapeHtml(company)}</td></tr>
            <tr><td style="padding:10px 14px;font-weight:700;color:#526174">Status</td><td style="padding:10px 14px;color:#087443;font-weight:700">Received by our team</td></tr>
          </table>
          <h2 style="margin:24px 0 10px;font-size:16px">Your project summary</h2>
          <div style="padding:15px 16px;background:#f6f9fc;border-left:3px solid #1687c5;border-radius:4px 10px 10px 4px;white-space:pre-wrap;overflow-wrap:anywhere;color:#334155">${escapeHtml(inquiry.message)}</div>
          <h2 style="margin:24px 0 10px;font-size:17px">What happens next?</h2>
          <ol style="padding-left:22px">
            <li>Our team will review your requirements.</li>
            <li>We will contact you within one business day.</li>
            <li>We will discuss your project requirements and next steps.</li>
          </ol>
          <p>If you have any additional information or need to update your request, simply reply to this email.</p>
          <p>Thank you for considering QYNVORA SOLUTIONS. We look forward to helping you move your project forward.</p>
          <p style="margin-bottom:4px">Best Regards,</p>
          <p style="margin-top:0"><strong>QYNVORA SOLUTIONS</strong><br>Software Development &amp; Digital Solutions</p>
          <hr style="border:0;border-top:1px solid #e3eaf3;margin:24px 0">
          <p style="margin:0;font-size:13px;color:#526174">
            Email: <a href="mailto:${escapeHtml(contactEmail)}" style="color:#087ca7">${escapeHtml(contactEmail)}</a><br>
            Website: ${websiteUrl ? `<a href="${escapeHtml(websiteUrl)}" style="color:#087ca7">${escapeHtml(websiteUrl)}</a>` : escapeHtml(websiteLine)}
          </p>
        </div>
      </div>
    </div>
  `;

  return { text, html };
}

app.post('/api/contact', rateLimitContact, async (req, res) => {
  const parsed = getInquiry(req.body);
  if (parsed.error) {
    return res.status(400).json({ error: parsed.error });
  }

  const { RESEND_API_KEY, CONTACT_FROM, CONTACT_TO } = process.env;
  if (!RESEND_API_KEY || !CONTACT_FROM || !CONTACT_TO) {
    return res.status(503).json({
      error: 'The contact email service is not configured yet. Please use the email address shown on this page.',
    });
  }

  const { inquiry } = parsed;
  const websiteUrl = process.env.WEBSITE_URL?.trim() || '';
  if (websiteUrl) {
    try {
      const parsedWebsiteUrl = new URL(websiteUrl);
      if (!['http:', 'https:'].includes(parsedWebsiteUrl.protocol)) {
        throw new Error('Unsupported website URL protocol.');
      }
    } catch {
      return res.status(503).json({
        error: 'The website URL is not configured correctly. Please contact us by email.',
      });
    }
  }

  const referenceId = `QYN-${new Date().getFullYear()}-${randomUUID()
    .slice(0, 8)
    .toUpperCase()}`;
  const emailText = [
    'New website inquiry',
    `Reference ID: ${referenceId}`,
    '',
    `Name: ${inquiry.name}`,
    `Email: ${inquiry.email}`,
    `Company: ${inquiry.company || 'Not provided'}`,
    `Market: ${inquiry.market}`,
    `Service: ${inquiry.serviceArea}`,
    `Budget: ${inquiry.budgetRange}`,
    '',
    'Project summary:',
    inquiry.message,
  ].join('\n');

  try {
    const delivery = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: CONTACT_FROM,
        to: [CONTACT_TO],
        reply_to: inquiry.email,
        subject: `New website inquiry: ${inquiry.serviceArea}`,
        text: emailText,
      }),
      signal: AbortSignal.timeout(10000),
    });
    const responseText = await delivery.text();
    let deliveryResult;

    try {
      deliveryResult = JSON.parse(responseText);
    } catch {
      deliveryResult = null;
    }

    if (!delivery.ok) {
      console.error(`Contact email provider returned HTTP ${delivery.status}.`);
      return res.status(502).json({
        error: 'We could not deliver your inquiry. Please try again or email us directly.',
      });
    }
    if (!deliveryResult || typeof deliveryResult.id !== 'string') {
      console.error('Contact email provider returned an invalid success response.');
      return res.status(502).json({
        error: 'We could not confirm delivery. Please try again or email us directly.',
      });
    }

    const confirmationEmail = createConfirmationEmail(
      inquiry,
      referenceId,
      CONTACT_TO,
      websiteUrl
    );
    let confirmationEmailSent = false;

    try {
      const confirmationDelivery = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${RESEND_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: CONTACT_FROM,
          to: [inquiry.email],
          reply_to: CONTACT_TO,
          subject: `We received your inquiry | QYNVORA SOLUTIONS`,
          ...confirmationEmail,
        }),
        signal: AbortSignal.timeout(10000),
      });
      const confirmationResponseText = await confirmationDelivery.text();
      let confirmationResult;

      try {
        confirmationResult = JSON.parse(confirmationResponseText);
      } catch {
        confirmationResult = null;
      }

      if (!confirmationDelivery.ok) {
        console.error(
          `Contact confirmation email provider returned HTTP ${confirmationDelivery.status}.`
        );
      } else if (!confirmationResult || typeof confirmationResult.id !== 'string') {
        console.error('Contact confirmation email provider returned an invalid success response.');
      } else {
        confirmationEmailSent = true;
      }
    } catch (error) {
      console.error('Contact confirmation email delivery failed.', error);
    }

    return res.status(201).json({ id: referenceId, confirmationEmailSent });
  } catch (error) {
    console.error('Contact email delivery failed.', error);
    return res.status(502).json({
      error: 'We could not deliver your inquiry. Please try again or email us directly.',
    });
  }
});

app.use('/api', (req, res) =>
  res.status(404).json({ error: 'API route not found.' })
);

const isProduction =
  process.env.NODE_ENV === 'production' || process.argv.includes('--production');
const port = Number(process.env.PORT || 3000);

if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error('PORT must be an integer between 1 and 65535.');
}

if (isProduction) {
  const distDirectory = path.join(rootDirectory, 'dist');
  app.use(express.static(distDirectory));
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api/')) {
      return res.status(404).json({ error: 'API route not found.' });
    }
    return res.sendFile(path.join(distDirectory, 'index.html'), (error) => {
      if (error) next(error);
    });
  });
} else {
  const { createServer } = await import('vite');
  const vite = await createServer({
    configFile: path.join(rootDirectory, 'vite.config.js'),
    server: { middlewareMode: true },
    appType: 'spa',
  });
  app.use(vite.middlewares);
}

app.use((error, req, res, next) => {
  if (res.headersSent) {
    return next(error);
  }

  if (error?.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Please submit valid JSON.' });
  }

  console.error('Unhandled server error.', error);
  return res.status(500).json({ error: 'Unexpected server error. Please try again later.' });
});

const server = app.listen(port, '0.0.0.0');
server.on('error', (error) => {
  console.error('Unable to start the web server.', error);
  process.exitCode = 1;
});
server.on('listening', () => {
  console.log(`Qynvora website and API listening on port ${port}.`);
});
