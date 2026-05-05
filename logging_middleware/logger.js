// const axios = require("axios");
// const config = require("./config");

// const accessToken = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJrcmlzaG5hMDYzNi5iZTIzQGNoaXRrYXJhLmVkdS5pbiIsImV4cCI6MTc3Nzk2Mjk1MCwiaWF0IjoxNzc3OTYyMDUwLCJpc3MiOiJBZmZvcmQgTWVkaWNhbCBUZWNobm9sb2dpZXMgUHJpdmF0ZSBMaW1pdGVkIiwianRpIjoiYzlmMWNiOTctZDdlZS00ZGFlLWFiMDUtMTJiY2ZjYjkyNDljIiwibG9jYWxlIjoiZW4tSU4iLCJuYW1lIjoia3Jpc2huYSB1cGFkaHlheSIsInN1YiI6ImE5YmFlMjE0LTEyY2QtNDAyNC05OTUxLTIzOTdjMjBhOGZjMSJ9LCJlbWFpbCI6ImtyaXNobmEwNjM2LmJlMjNAY2hpdGthcmEuZWR1LmluIiwibmFtZSI6ImtyaXNobmEgdXBhZGh5YXkiLCJyb2xsTm8iOiIyMzEwOTkwNjM2IiwiYWNjZXNzQ29kZSI6IkVYZnZEcCIsImNsaWVudElEIjoiYTliYWUyMTQtMTJjZC00MDI0LTk5NTEtMjM5N2MyMGE4ZmMxIiwiY2xpZW50U2VjcmV0IjoiVERZeVJXa3V1bnVqZWJobSJ9.6cwVGkGQVlgN6eW_KDoi7VeVyxAU-onnQSjzNqbCRKQ"; // from Postman

// async function Log(stack, level, pkg, message) {
//   try {
//     console.log("🚀 Sending log...");

//     const payload = {
//       stack: stack.toLowerCase(),
//       level: level.toLowerCase(),
//       package: pkg.toLowerCase(),
//       message: message,
//     };

//     const res = await axios.post(`${config.BASE_URL}/logs`, payload, {
//       headers: {
//         Authorization: `Bearer ${accessToken}`,
//         "Content-Type": "application/json",
//       },
//       timeout: 5000, // 🔥 prevents hanging
//     });

//     console.log("✅ Log sent:", res.status);
//   } catch (error) {
//     console.error("❌ Logging failed:", error.response?.data || error.message);
//   }
// }

// module.exports = Log;


const axios = require("axios");
const config = require("./config");

let accessToken = null;

// 🔑 Get token automatically
async function getToken() {
  try {
    const res = await axios.post(`${config.BASE_URL}/auth`, {
      email: config.EMAIL,
      name: config.NAME,
      rollNo: config.ROLL_NO,
      accessCode: config.ACCESS_CODE,
      clientID: config.CLIENT_ID,
      clientSecret: config.CLIENT_SECRET,
    });

    accessToken = res.data.access_token;
    console.log("✅ New token generated");
  } catch (err) {
    console.error("❌ Auth failed:", err.response?.data || err.message);
  }
}

// 🔥 Log function
async function Log(stack, level, pkg, message) {
  try {
    if (!accessToken) {
      await getToken();
    }

    const payload = {
      stack: stack.toLowerCase(),
      level: level.toLowerCase(),
      package: pkg.toLowerCase(),
      message: message,
    };

    await axios.post(`${config.BASE_URL}/logs`, payload, {
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
    });

    console.log("✅ Log sent");

  } catch (error) {
    // 🔥 If token expired → retry once
    if (error.response?.status === 401) {
      console.log("🔄 Token expired, regenerating...");
      await getToken();

      return Log(stack, level, pkg, message); // retry
    }

    console.error("❌ Logging failed:", error.response?.data || error.message);
  }
}

module.exports = Log;