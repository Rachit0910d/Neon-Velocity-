const verifyEmailTemplate = ({ username, verificationLink }) => {
  return `
  <!DOCTYPE html>
  <html>

  <body
    style="
      font-family:Arial;
      background:#f4f4f4;
      padding:40px;
    "
  >

    <div
      style="
      max-width:600px;
      margin:auto;
      background:white;
      padding:40px;
      border-radius:10px;
      text-align:center;
    "
    >

      <h2>Verify Your Email</h2>

      <p>Hello ${username},</p>

      <p>
      Please verify your email by clicking the button below.
      </p>

      <a
        href="${verificationLink}"
        style="
        display:inline-block;
        margin-top:20px;
        padding:15px 30px;
        background:#2563eb;
        color:white;
        text-decoration:none;
        border-radius:6px;
        "
      >
        Verify Email
      </a>

      <p style="margin-top:30px;color:gray;">
      This link expires in 24 hours.
      </p>

    </div>

  </body>

  </html>
  `;
};

export default verifyEmailTemplate;