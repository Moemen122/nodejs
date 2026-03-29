const nodemailer = require("nodemailer");

// Create a transporter
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "[your-email]@gmail.com",
    pass: "[your-app-password]",
  },
});

// Email options
const mailOptions = {
  from: "[your-email]@gmail.com",
  to: "[recipient-email]@gmail.com",
  subject: "Test Email from Node.js",
  text: "Hello! This is a test email sent from Node.js using Nodemailer.",
};

// Send email
transporter.sendMail(mailOptions, (error, info) => {
  if (error) {
    console.log("Error:", error);
  } else {
    console.log("Email sent:", info.response);
  }
});
