const express = require('express');
const app = express();

app.get('/version', (req, res) => {
  res.json({ version: '1.0.0' });
});

if (require.main === module) {
  const port = process.env.PORT || 3000;
  app.listen(port, () => {
    console.log(`Server running on port ${port}`);
  });
}

module.exports = app;