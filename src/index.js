const express = require("express");
const app = express();
const PORT = 3000;

// JSON受け取り
app.use(express.json());

/**
 * STEP1: 基本ルート
 */
app.get("/", (req, res) => {
  res.send(":rocket: Node.js Docker Tutorial");
});

/**
 * STEP2: GET API
 */
app.get("/api/hello", (req, res) => {
  res.json({
    message: "Hello World!"
  });
});

/**
 * STEP3: パラメータ付き
 */
app.get("/api/user/:name", (req, res) => {
  res.json({
    message: `Hello ${req.params.name}`
  });
});

/**
 * STEP4: POST API
 */
app.post("/api/user", (req, res) => {
  res.json({
    message: "データ受信成功",
    data: req.body
  });
});

app.listen(PORT, () => {
  console.log(`Server running: http://localhost:${PORT}`);
});