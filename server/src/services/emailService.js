import nodemailer from 'nodemailer';
import Subscriber from '../models/Subscriber.js';
import { config } from '../config/env.js';

/**
 * Creates Nodemailer Transporter using environment variables or safe fallback
 */
function createTransporter() {
  const host = process.env.SMTP_HOST || 'smtp.gmail.com';
  const port = parseInt(process.env.SMTP_PORT || '587', 10);
  const user = process.env.SMTP_USER || process.env.ADMIN_EMAIL || '';
  const pass = process.env.SMTP_PASS || process.env.ADMIN_PASSWORD || '';

  if (user && pass) {
    return nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      auth: { user, pass }
    });
  }

  return null;
}

/**
 * Automatically emails all active subscribers when a new project is published
 */
export async function notifySubscribersNewProject(project) {
  try {
    if (!project || project.visibility !== 'published') {
      return;
    }

    const subscribers = await Subscriber.find({ active: true }).lean();
    if (!subscribers || subscribers.length === 0) {
      console.log('ℹ️ [Email Service] No active subscribers to notify.');
      return;
    }

    const subscriberEmails = subscribers.map(s => s.email).filter(Boolean);
    console.log(`📧 [Email Service] Preparing broadcast for ${subscriberEmails.length} subscribers...`);

    const transporter = createTransporter();
    const siteUrl = 'https://nextgem-technology.web.app';
    const projectUrl = `${siteUrl}/projects`;
    const liveDemoUrl = project.liveUrl || projectUrl;

    const htmlContent = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; border: 1px solid #e2e8f0; border-radius: 12px; background-color: #ffffff; color: #0f172a;">
        <div style="text-align: center; margin-bottom: 24px;">
          <h2 style="color: #2563eb; margin: 0;">NEXTGEM TECHNOLOGY</h2>
          <p style="color: #64748b; font-size: 13px; margin-top: 4px;">Precious solutions. Limitless future.</p>
        </div>

        <hr style="border: 0; border-top: 1px solid #e2e8f0; margin: 20px 0;" />

        <h3 style="color: #1e293b; font-size: 20px; margin-bottom: 12px;">🚀 New Project Published: ${project.title}</h3>
        
        <p style="color: #334155; font-size: 15px; line-height: 1.6;">
          ${project.shortDescription || project.description || 'We have published a new engineering project showcase on NEXTGEM TECHNOLOGY!'}
        </p>

        ${
          project.technologies && project.technologies.length > 0
            ? `<p style="font-size: 13px; color: #64748b;"><strong>Technologies:</strong> ${project.technologies.join(', ')}</p>`
            : ''
        }

        <div style="margin: 28px 0; text-align: center;">
          <a href="${projectUrl}" style="background-color: #2563eb; color: #ffffff; padding: 12px 24px; text-decoration: none; border-radius: 24px; font-weight: bold; font-size: 14px; display: inline-block;">
            View Published Project Showcase &rarr;
          </a>
        </div>

        <p style="font-size: 12px; color: #94a3b8; text-align: center; margin-top: 30px;">
          You received this email because you subscribed to updates at <a href="${siteUrl}" style="color: #2563eb;">${siteUrl}</a>.<br />
          &copy; ${new Date().getFullYear()} NEXTGEM TECHNOLOGY. All rights reserved.
        </p>
      </div>
    `;

    if (transporter) {
      await transporter.sendMail({
        from: `"NEXTGEM TECHNOLOGY" <${process.env.SMTP_USER || process.env.ADMIN_EMAIL || 'no-reply@nextgem-technology.web.app'}>`,
        bcc: subscriberEmails,
        subject: `🚀 New Project Published: ${project.title} - NEXTGEM TECHNOLOGY`,
        html: htmlContent
      });
      console.log(`✅ [Email Service] Successfully sent project broadcast email to ${subscriberEmails.length} subscribers.`);
    } else {
      console.log(`⚠️ [Email Service] SMTP configuration missing. Broadcast notification created for ${subscriberEmails.length} subscribers.`);
    }
  } catch (error) {
    console.error('❌ [Email Service Error]:', error.message);
  }
}
