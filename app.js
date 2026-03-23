const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.send("Hello from 3-tier app 🚀");
});

app.listen(3000);
