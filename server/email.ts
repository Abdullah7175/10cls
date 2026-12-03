import nodemailer from 'nodemailer';
import type { InsertContactMessage } from '@shared/schema';
import { escapeHtml } from './lib/security';

export async function sendContactEmail(message: InsertContactMessage): Promise<void> {
  const recipientEmail = process.env.CONTACT_EMAIL || 'info@10cls-corp.com';
  const smtpHost = process.env.SMTP_HOST || 'smtp.gmail.com';
  const smtpPort = parseInt(process.env.SMTP_PORT || '587');
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;

  if (!smtpUser || !smtpPass) {
    const configError = new Error('SMTP_NOT_CONFIGURED');
    configError.name = 'EmailConfigError';
    console.warn('Email credentials not configured. Message stored but email not sent.');
    throw configError;
  }

  const transporter = nodemailer.createTransport({
    host: smtpHost,
    port: smtpPort,
    secure: smtpPort === 465,
    auth: {
      user: smtpUser,
      pass: smtpPass,
    },
  });

  const safeName = escapeHtml(message.name);
  const safeEmail = escapeHtml(message.email);
  const safeCompany = message.company ? escapeHtml(message.company) : '';
  const safeMessage = escapeHtml(message.message).replace(/\n/g, '<br>');

  const htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: Arial, sans-serif; background-color: #060a12; color: #f5f7fb; padding: 20px; }
        .container { max-width: 600px; margin: 0 auto; background-color: #0b1220; border: 1px solid #00e5ff; padding: 30px; }
        .header { color: #00e5ff; font-size: 22px; margin-bottom: 20px; border-bottom: 2px solid #00e5ff; padding-bottom: 10px; }
        .field { margin-bottom: 15px; }
        .label { color: #00e5ff; font-weight: bold; }
        .value { color: #f5f7fb; margin-left: 10px; }
        .footer { margin-top: 30px; padding-top: 20px; border-top: 1px solid #243044; font-size: 12px; color: #9aa7b8; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">10cls — New Contact Message</div>
        <div class="field">
          <span class="label">From:</span>
          <span class="value">${safeName}</span>
        </div>
        <div class="field">
          <span class="label">Email:</span>
          <span class="value">${safeEmail}</span>
        </div>
        ${safeCompany ? `
        <div class="field">
          <span class="label">Company:</span>
          <span class="value">${safeCompany}</span>
        </div>
        ` : ''}
        <div class="field">
          <span class="label">Message:</span>
          <div class="value" style="margin-top: 10px; padding: 15px; background-color: #060a12; border-left: 3px solid #00e5ff;">
            ${safeMessage}
          </div>
        </div>
        <div class="footer">
          This message was sent from the 10cls website contact form.
        </div>
      </div>
    </body>
    </html>
  `;

  const mailOptions = {
    from: `"10cls Contact Form" <${smtpUser}>`,
    to: recipientEmail,
    replyTo: message.email,
    subject: `New Contact: ${message.name.slice(0, 80)}${message.company ? ` (${message.company.slice(0, 60)})` : ''}`,
    html: htmlContent,
    text: `
New Contact Message from 10cls Website

From: ${message.name}
Email: ${message.email}
${message.company ? `Company: ${message.company}` : ''}

Message:
${message.message}
    `.trim(),
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log('Contact email sent successfully');
  } catch (error) {
    console.error('Failed to send contact email');
    throw new Error('Failed to send email notification');
  }
}
