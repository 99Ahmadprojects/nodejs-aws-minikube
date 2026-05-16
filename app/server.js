const express = require('express');
const os = require('os');

const app = express();
const PORT = process.env.PORT || 3000;

let visitorCount = 0;

function getRuntimeId() {
  return process.env.HOSTNAME || os.hostname();
}

function currentTimestamp() {
  return new Date().toISOString();
}

app.get('/', (req, res) => {
  visitorCount += 1;

  const runtimeId = getRuntimeId();
  const timestamp = currentTimestamp();

  res.setHeader('Content-Type', 'text/html');
  res.send(`
    <!doctype html>
    <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>Node.js on AWS Free Tier</title>
      <style>
        body {
          font-family: Arial, sans-serif;
          margin: 0;
          padding: 0;
          background: #f4f7fb;
          color: #1f2937;
        }
        .container {
          max-width: 820px;
          margin: 40px auto;
          background: white;
          padding: 28px;
          border-radius: 16px;
          box-shadow: 0 10px 30px rgba(0,0,0,0.08);
        }
        h1 {
          margin-top: 0;
          color: #0f172a;
        }
        .card {
          background: #eef6ff;
          padding: 16px;
          border-radius: 12px;
          margin: 14px 0;
          font-size: 18px;
        }
        .label {
          font-weight: 700;
          display: inline-block;
          min-width: 180px;
        }
        .footer {
          margin-top: 24px;
          font-size: 14px;
          color: #6b7280;
        }
        a {
          color: #2563eb;
          text-decoration: none;
        }
      </style>
    </head>
    <body>
      <div class="container">
        <h1>Node.js Web Application on AWS Free Tier</h1>
        <p>This app is running inside Docker and deployed on Kubernetes via Minikube on EC2.</p>

        <div class="card">
          <span class="label">Timestamp:</span> ${timestamp}
        </div>

        <div class="card">
          <span class="label">Container ID:</span> ${runtimeId}
        </div>

        <div class="card">
          <span class="label">Visitor Counter:</span> ${visitorCount}
        </div>

        <div class="footer">
          Health check: <a href="/health">/health</a>
        </div>
      </div>
    </body>
    </html>
  `);
});

app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: currentTimestamp(),
    containerId: getRuntimeId(),
    visitorCount,
    uptimeSeconds: Math.floor(process.uptime())
  });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on port ${PORT}`);
});