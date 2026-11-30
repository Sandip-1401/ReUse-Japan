import nodemailer from "nodemailer";

type SendEmailParams = {
   to: string;
   subject: string;
   text: string;
   html: string;
};

export async function sendEmail({ to, subject, text, html }: SendEmailParams) {
   const smtpUser = process.env.SMTP_USER;
   const smtpPass = process.env.SMTP_PASS;

   // Fallback for local/dev when Gmail SMTP credentials are not configured
   if (!smtpUser || !smtpPass) {
      console.log("\n=== [EMAIL CONSOLE FALLBACK] ===");
      console.log(`To: ${to}`);
      console.log(`Subject: ${subject}`);
      console.log(`Message:\n${text}`);
      console.log("================================\n");
      return;
   }

   const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
         user: smtpUser,
         pass: smtpPass,
      },
   });

   await transporter.sendMail({
      from: `"ReUse Japan" <${smtpUser}>`,
      to,
      subject,
      text,
      html,
   });
}
