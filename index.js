const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.json({ message: 'Hello from Harness sample app (no Docker)!' });
});

// Export app for tests
module.exports = app;

// Start server if run directly
if (require.main === module) {
  const port = process.env.PORT || 3000;
  app.listen(port, () => {
    // eslint-disable-next-line no-console
    console.log(`Server listening on port ${port}`);
  });
}