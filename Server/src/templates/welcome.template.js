const welcomeTemplate = ({ username }) => {
  return `
  <!DOCTYPE html>
  <html>
  <head>
      <style>
          body{
              font-family:Arial,sans-serif;
              background:#f5f5f5;
              padding:40px;
          }

          .container{
              max-width:600px;
              margin:auto;
              background:white;
              border-radius:10px;
              padding:40px;
              text-align:center;
          }

          h1{
              color:#2563eb;
          }

          p{
              color:#444;
              line-height:1.6;
          }
      </style>
  </head>

  <body>

      <div class="container">

          <h1>Welcome to Neon Velocity 🎮</h1>

          <p>Hello <strong>${username}</strong>,</p>

          <p>
          Your account has been created successfully.
          </p>

          <p>
          Get ready to participate in tournaments,
          climb the leaderboard,
          and compete with players around the world.
          </p>

      </div>

  </body>
  </html>
  `;
};

export default welcomeTemplate;