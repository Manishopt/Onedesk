const nodemailer = require('nodemailer');

// Create transporter if SMTP is configured
let transporter = null;
if (process.env.SMTP_HOST && process.env.SMTP_PORT && process.env.SMTP_USER && process.env.SMTP_PASS) {
  transporter = nodemailer.createTransporter({
    host: process.env.SMTP_HOST,
    port: process.env.SMTP_PORT,
    secure: process.env.SMTP_SECURE === 'true',
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
}

const sendEmail = async (to, subject, body) => {
  if (transporter) {
    try {
      await transporter.sendMail({
        from: process.env.SMTP_FROM || process.env.SMTP_USER,
        to,
        subject,
        html: body,
      });
      console.log(`[Email] Sent to ${to}: ${subject}`);
    } catch (error) {
      console.error('[Email] Error sending email:', error);
    }
  } else {
    // Fallback to console logging
    console.log('[EmailStub]', to, subject, body);
  }
};

module.exports = { sendEmail };
