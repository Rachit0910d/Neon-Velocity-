import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  host: process.env.MAILTRAP_SMTP_HOST,
  port: Number(process.env.MAILTRAP_SMTP_PORT),
  secure: false,
  auth: {
    user: process.env.MAILTRAP_SMTP_USERNAME,
    pass: process.env.MAILTRAP_SMTP_PASSWORD,
  },
});

transporter
  .verify()
  .then(() => console.log("SMTP server connected"))
  .catch((error) => console.error("SMTP error: ", error));

export default transporter;