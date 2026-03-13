const express = require('express');
const app = express();
app.use(express.json());
const PORT = process.env.PORT;

app.get('/', (req, res) => {
  res.send('Hello World!!!@ 5200 india win 2026 T20!!!@@@!');
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});