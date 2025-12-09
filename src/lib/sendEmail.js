"use client";

import emailjs from "@emailjs/browser";

const sendEmail = async ({ subject, email, username, message }) => {
  try {
    const result = await emailjs.send(
      process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID,
      process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID,
      {
        subject,
        user_name: username,
        user_email: email,
        message,
      },
      process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY
    );

    console.log("Email sent:", result.text);
  } catch (error) {
    console.error("EMAILJS_CLIENT_ERROR:", error);
  }
};

export default sendEmail;
