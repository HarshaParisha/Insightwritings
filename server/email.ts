import type { StoredManuscriptSubmission, Journal } from "@shared/schema";

const BREVO_API_URL = "https://api.brevo.com/v3/smtp/email";
const NOTIFICATION_EMAIL = "harshaparisha@gmail.com";
const SENDER_EMAIL = "onestop.ai007@gmail.com";
const SENDER_NAME = "Harsha";

interface BrevoEmailPayload {
  sender: { name: string; email: string };
  to: { email: string; name: string }[];
  subject: string;
  htmlContent: string;
}

export async function sendManuscriptNotification(
  submission: StoredManuscriptSubmission,
  journal: Journal | undefined
): Promise<boolean> {
  const apiKey = process.env.BREVO_API_KEY;
  
  if (!apiKey) {
    console.warn("BREVO_API_KEY not configured - skipping email notification");
    return false;
  }

  const journalName = journal?.name || "Unknown Journal";
  
  const authorDisplay = submission.salutation 
    ? `${submission.salutation} ${submission.authorName}` 
    : submission.authorName;

  const emailPayload: BrevoEmailPayload = {
    sender: {
      name: SENDER_NAME,
      email: SENDER_EMAIL,
    },
    to: [
      {
        email: NOTIFICATION_EMAIL,
        name: "Editorial Team",
      },
    ],
    subject: `New Manuscript Submission: ${submission.title}`,
    htmlContent: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #1e40af;">New Manuscript Submission</h2>
        <p>A new manuscript has been submitted for review.</p>
        
        <table style="width: 100%; border-collapse: collapse; margin: 20px 0;">
          <tr style="background-color: #f3f4f6;">
            <td style="padding: 12px; border: 1px solid #e5e7eb; font-weight: bold; width: 140px;">Manuscript Title</td>
            <td style="padding: 12px; border: 1px solid #e5e7eb;">${submission.title}</td>
          </tr>
          <tr>
            <td style="padding: 12px; border: 1px solid #e5e7eb; font-weight: bold;">Article Type</td>
            <td style="padding: 12px; border: 1px solid #e5e7eb;">${submission.articleType || "Not specified"}</td>
          </tr>
          <tr style="background-color: #f3f4f6;">
            <td style="padding: 12px; border: 1px solid #e5e7eb; font-weight: bold;">Journal</td>
            <td style="padding: 12px; border: 1px solid #e5e7eb;">${journalName}</td>
          </tr>
        </table>

        <h3 style="color: #374151; margin-top: 24px;">Author Information</h3>
        <table style="width: 100%; border-collapse: collapse; margin: 12px 0;">
          <tr style="background-color: #f3f4f6;">
            <td style="padding: 12px; border: 1px solid #e5e7eb; font-weight: bold; width: 140px;">Author Name</td>
            <td style="padding: 12px; border: 1px solid #e5e7eb;">${authorDisplay}</td>
          </tr>
          <tr>
            <td style="padding: 12px; border: 1px solid #e5e7eb; font-weight: bold;">Email</td>
            <td style="padding: 12px; border: 1px solid #e5e7eb;"><a href="mailto:${submission.email}">${submission.email}</a></td>
          </tr>
          <tr style="background-color: #f3f4f6;">
            <td style="padding: 12px; border: 1px solid #e5e7eb; font-weight: bold;">Phone</td>
            <td style="padding: 12px; border: 1px solid #e5e7eb;">${submission.phone || "Not provided"}</td>
          </tr>
          <tr>
            <td style="padding: 12px; border: 1px solid #e5e7eb; font-weight: bold;">Country</td>
            <td style="padding: 12px; border: 1px solid #e5e7eb;">${submission.country || "Not provided"}</td>
          </tr>
          ${submission.postalAddress ? `
          <tr style="background-color: #f3f4f6;">
            <td style="padding: 12px; border: 1px solid #e5e7eb; font-weight: bold;">Postal Address</td>
            <td style="padding: 12px; border: 1px solid #e5e7eb;">${submission.postalAddress}</td>
          </tr>
          ` : ""}
          <tr style="background-color: #f3f4f6;">
            <td style="padding: 12px; border: 1px solid #e5e7eb; font-weight: bold;">Submitted</td>
            <td style="padding: 12px; border: 1px solid #e5e7eb;">${new Date(submission.submittedAt).toLocaleString()}</td>
          </tr>
        </table>

        <h3 style="color: #374151; margin-top: 24px;">Manuscript Files</h3>
        <table style="width: 100%; border-collapse: collapse; margin: 12px 0;">
          ${submission.pdfUrl ? `
          <tr style="background-color: #f3f4f6;">
            <td style="padding: 12px; border: 1px solid #e5e7eb; font-weight: bold; width: 140px;">PDF URL</td>
            <td style="padding: 12px; border: 1px solid #e5e7eb;"><a href="${submission.pdfUrl}">${submission.pdfUrl}</a></td>
          </tr>
          ` : ""}
          ${submission.googleDriveLink ? `
          <tr>
            <td style="padding: 12px; border: 1px solid #e5e7eb; font-weight: bold; width: 140px;">Google Drive</td>
            <td style="padding: 12px; border: 1px solid #e5e7eb;"><a href="${submission.googleDriveLink}">${submission.googleDriveLink}</a></td>
          </tr>
          ` : ""}
        </table>
        
        <h3 style="color: #374151; margin-top: 24px;">Abstract</h3>
        <p style="background-color: #f9fafb; padding: 16px; border-radius: 8px; line-height: 1.6;">
          ${submission.abstract}
        </p>
        
        <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 24px 0;">
        <p style="color: #6b7280; font-size: 12px;">
          This is an automated notification from InsightWritings.
          Please log in to the admin panel to review this submission.
        </p>
      </div>
    `,
  };

  try {
    const response = await fetch(BREVO_API_URL, {
      method: "POST",
      headers: {
        "accept": "application/json",
        "api-key": apiKey,
        "content-type": "application/json",
      },
      body: JSON.stringify(emailPayload),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("Brevo API error:", errorText);
      return false;
    }

    console.log("Email notification sent successfully");
    return true;
  } catch (error) {
    console.error("Failed to send email notification:", error);
    return false;
  }
}
