const nodemailer = require("nodemailer");
const dotenv = require("dotenv");

dotenv.config();

const sendEmail = async (to, subject, text) => {
  try {
    // Choose transport based on ENV settings
    const transporter = nodemailer.createTransport({
      host: process.env.EMAIL_HOST || "smtp.gmail.com",
      port: process.env.EMAIL_PORT || 587,
      secure: false, // true for port 465, false for other ports
      auth: {
        user: process.env.EMAIL_USER, // e.g. your Gmail or Ethereal user
        pass: process.env.EMAIL_PASS, // password or app password
      },
    });

    const mailOptions = {
      from: `"OLP Support" <${process.env.EMAIL_USER}>`,
      to,
      subject,
      text,
    };

    const info = await transporter.sendMail(mailOptions);

    console.log("✅ Message sent: %s", info.messageId);

    // Optional: Preview URL if using Ethereal
    if (nodemailer.getTestMessageUrl(info)) {
      console.log("🔍 Preview URL: %s", nodemailer.getTestMessageUrl(info));
    }
  } catch (error) {
    console.error("❌ Email sending failed:", error.message);
    throw error;
  }
};

module.exports = sendEmail;
