const express = require('express');
const app = express();
app.use(express.json());

let responses = [];

// Nhận dữ liệu từ form
app.post('/submit', (req, res) => {
  responses.push(req.body);
  res.send("Đã ghi nhận phản hồi!");
});

// Trả dữ liệu cho trang kết quả
app.get('/results', (req, res) => {
  res.json(responses);
});

// Xoá dữ liệu
app.delete('/results', (req, res) => {
  responses = [];
  res.send("Đã xoá dữ liệu!");
});

app.listen(process.env.PORT || 3000, () => console.log("Server đang chạy..."));
