
const nodemailer = require('nodemailer');
const { Resend } = require('resend');

let cachedTransporter;
let resend;

function getTransporter() {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env;

  if (!SMTP_HOST || !SMTP_PORT || !SMTP_USER || !SMTP_PASS) {
    throw new Error('SMTP configuration is missing.');
  }

  if (!cachedTransporter) {
    const port = Number(SMTP_PORT);

    cachedTransporter = nodemailer.createTransport({
      host: SMTP_HOST,
      port,
      secure: port === 465,
      auth: {
        user: SMTP_USER,
        pass: SMTP_PASS,
      },
    });
  }

  return cachedTransporter;
}

async function sendVerificationCode({ to, name, code }) {
  const text = `Hi ${name},

Your Career Copilot verification code is ${code}.
It expires in 10 minutes.

If you did not create this account, you can ignore this email.`;

  // Production: Resend API
  if (process.env.RESEND_API_KEY) {
    if (!resend) {
      resend = new Resend(process.env.RESEND_API_KEY);
    }

    const { data, error } = await resend.emails.send({
      from: 'Career Copilot <onboarding@resend.dev>',
      to,
      subject: 'Verify your Career Copilot email',
      text,
    });

    if (error) {
      throw new Error(error.message || 'Resend email delivery failed');
    }

    return data;
  }

  // Localhost: Gmail SMTP
  const transporter = getTransporter();

  const from = process.env.SMTP_FROM || process.env.SMTP_USER;

  return transporter.sendMail({
    from: `Career Copilot <${from}>`,
    to,
    subject: 'Verify your Career Copilot email',
    text,
  });
}

module.exports = { sendVerificationCode };
