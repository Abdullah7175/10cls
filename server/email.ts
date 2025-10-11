import nodemailer from 'nodemailer';
import type { InsertContactMessage } from '@shared/schema';

export async function sendContactEmail(message: InsertContactMessage): Promise<void> {
  const recipientEmail = process.env.CONTACT_EMAIL || 'hello@10cls.com';
  const smtpHost = process.env.SMTP_HOST || 'smtp.gmail.com';
  const smtpPort = parseInt(process.env.SMTP_PORT || '587');
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;

  if (!smtpUser || !smtpPass) {
    const configError = new Error('SMTP_NOT_CONFIGURED');
    configError.name = 'EmailConfigError';
    console.warn('⚠️  Email credentials not configured. Message stored but email not sent.');
    console.log('To enable email notifications, set these environment variables:');
    console.log('  - SMTP_HOST (default: smtp.gmail.com)');
    console.log('  - SMTP_PORT (default: 587)');
    console.log('  - SMTP_USER (your email address)');
    console.log('  - SMTP_PASS (your email password or app password)');
    console.log('  - CONTACT_EMAIL (recipient email, default: hello@10cls.com)');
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

  const htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: 'Courier New', monospace; background-color: #0a0a0a; color: #fafafa; padding: 20px; }
        .container { max-width: 600px; margin: 0 auto; background-color: #1a1a1a; border: 1px solid #00ff41; padding: 30px; }
        .header { color: #00ff41; font-size: 24px; margin-bottom: 20px; border-bottom: 2px solid #00ff41; padding-bottom: 10px; }
        .field { margin-bottom: 15px; }
        .label { color: #00ff41; font-weight: bold; }
        .value { color: #fafafa; margin-left: 10px; }
        .footer { margin-top: 30px; padding-top: 20px; border-top: 1px solid #333; font-size: 12px; color: #888; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">&lt;10cls/&gt; New Contact Message</div>
        <div class="field">
          <span class="label">From:</span>
          <span class="value">${message.name}</span>
        </div>
        <div class="field">
          <span class="label">Email:</span>
          <span class="value">${message.email}</span>
        </div>
        ${message.company ? `
        <div class="field">
          <span class="label">Company:</span>
          <span class="value">${message.company}</span>
        </div>
        ` : ''}
        <div class="field">
          <span class="label">Message:</span>
          <div class="value" style="margin-top: 10px; padding: 15px; background-color: #0a0a0a; border-left: 3px solid #00ff41;">
            ${message.message.replace(/\n/g, '<br>')}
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
    subject: `New Contact: ${message.name}${message.company ? ` (${message.company})` : ''}`,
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
    console.log(`✅ Contact email sent successfully to ${recipientEmail}`);
  } catch (error) {
    console.error('❌ Failed to send contact email:', error);
    throw new Error('Failed to send email notification');
  }
}
