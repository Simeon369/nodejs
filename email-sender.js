const nodemailer = require("nodemailer");

// Create transporter (using Gmail as example)
// Note: the correct method is `createTransport` (not `createTransporter`).
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "metaastore@gmail.com", // Replace with your email
    pass: "Metaastore369", // Replace with your app password (not regular password)
  },
});

// Email configuration
const mailOptions = {
  from: "simeonogunyinka@gmail.com",
  to: "simeonthedeveloper@gmail.com", // Replace with recipient email
  subject: "Test Email from Node.js",
  text: "Hello from Node.js! This is a test email.",
  html: "<h1>Hello from Node.js!</h1><p>This is a test email.</p>",
};

// Verify transporter configuration before sending (gives clearer error messages)
transporter.verify((verifyErr, success) => {
  if (verifyErr) {
    console.log("Transporter verification failed:", verifyErr);
    return;
  }

  console.log("Transporter is ready, sending message...");
  transporter.sendMail(mailOptions, (error, info) => {
    if (error) {
      console.log("Error occurred while sending:", error);
    } else {
      console.log("Email sent successfully!");
      console.log("Message ID:", info.messageId);
      console.log("Response:", info.response);
    }
  });
});
