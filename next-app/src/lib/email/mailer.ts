import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER || "aashideepcleanningservices@gmail.com",
    pass: process.env.EMAIL_PASS || "your_app_password_here",
  },
});

export const sendNotificationEmail = async (data: {
  name: string;
  phone: string;
  email?: string;
  service: string;
  message?: string;
  type: "Booking" | "Contact";
}) => {
  const mailOptions = {
    from: process.env.EMAIL_USER || "aashideepcleanningservices@gmail.com",
    to: "aashideepcleanningservices@gmail.com",
    subject: `New ${data.type} Received`,
    text: `
    New ${data.type} Form Enquiry

    Name: ${data.name}
    Phone: ${data.phone}
    Email: ${data.email || "N/A"}
    Service: ${data.service}

    Message:
    ${data.message || "N/A"}
    `,
  };

  try {
    // Only send if password is set to prevent crashes in development
    if (process.env.EMAIL_PASS) {
      await transporter.sendMail(mailOptions);
      console.log("Email notification sent successfully.");
    } else {
      console.log("EMAIL_PASS not set. Skipping email notification.");
    }
  } catch (error) {
    console.error("Error sending email:", error);
  }
};
