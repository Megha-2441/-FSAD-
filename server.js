const express = require("express");
const bodyParser = require("body-parser");
const path = require("path");

const app = express();
const PORT = 3000;

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(__dirname));

// Serve your main page (auth.html)
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "auth.html"));
});

// Handle login
app.post("/login", (req, res) => {
  const { username, password } = req.body;

  if (username === "admin" && password === "1234") {
    res.send("<h2 style='text-align:center;color:green;'>✅ Login Successful!</h2>");
  } else {
    res.send("<h2 style='text-align:center;color:red;'>❌ Invalid username or password</h2>");
  }
});

// Handle signup
app.post("/signup", (req, res) => {
  const { username, email, password } = req.body;

  // (Later, you could save this to a database)
  console.log(`New user created: ${username} (${email})`);

  res.send(`<h2 style='text-align:center;color:green;'>✅ Account created successfully for ${username}</h2>`);
});

// Start server
app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
