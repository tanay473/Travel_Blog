// travel-blog-backend/server.js

require('dotenv').config();

const app = require('./src/app');
const connectDB = require('./src/config/db');

// Connect eagerly when running as a standalone Node server
if (require.main === module) {
  connectDB();
  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
}

module.exports = app;
