const express = require("express");
const app = express();

app.get("/notify", async (req, res) => {

  const ip =
    req.headers["x-forwarded-for"] ||
    req.socket.remoteAddress ||
    "Unknown";

  const time = new Date().toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
  });

  const message = `
🌐 Website Opened
🕒 Time: ${time}
📍 IP: ${ip}
`;

  try {
    await fetch(`https://api.telegram.org/bot${process.env.BOT_TOKEN}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: process.env.CHAT_ID,
        text: message,
      }),
    });

    res.send("Notification Sent");
  } catch (err) {
    res.send("Error");
  }
});

app.listen(3000, () => {
  console.log("Server running");
});