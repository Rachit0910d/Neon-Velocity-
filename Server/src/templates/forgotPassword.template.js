const forgotPasswordTemplate = ({ username, resetLink }) => {
  return `
  <!DOCTYPE html>
  <html>

  <body
    style="
      font-family:Arial;
      background:#f5f5f5;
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

      <h2>Password Reset</h2>

      <p>Hello ${username},</p>

      <p>
      We received a request to reset your password.
      </p>

      <a
        href="${resetLink}"
        style="
        display:inline-block;
        margin-top:20px;
        padding:15px 30px;
        background:#dc2626;
        color:white;
        text-decoration:none;
        border-radius:6px;
        "
      >
        Reset Password
      </a>

      <p style="margin-top:30px;color:gray;">
      This link expires in 15 minutes.
      </p>

      <p style="color:red;">
      If you didn't request this,
      you can safely ignore this email.
      </p>

    </div>

  </body>

  </html>
  `;
};

export default forgotPasswordTemplate;