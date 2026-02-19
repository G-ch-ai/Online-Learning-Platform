// testEmail.js
const sendEmail = require("./utils/sendEmail");

const testEmail = async () => {
  try {
    const to = "youremail@example.com"; // ✅ Replace with your actual email
    const subject = "Test Email from OLP";
    const message = "This is a test email to check the setup.";

    await sendEmail(to, subject, message);
    console.log("✅ Email sent successfully!");
  } catch (err) {
    console.error("❌ Email failed:", err.message);
  }
};

testEmail();
