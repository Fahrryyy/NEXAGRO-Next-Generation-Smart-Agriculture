import express from 'express';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json());

app.post('/api/chat', async (req, res) => {
  const { messages } = req.body;

  // sementara dummy dulu
  res.json({
    reply: "Ini jawaban dummy dari server 🚀",
  });
});

app.listen(3000, () => {
  console.log('Server jalan di http://localhost:3000');
});