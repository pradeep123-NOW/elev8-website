const express = require('express');
const bodyParser = require('body-parser');
const dotenv = require('dotenv');
const cors = require('cors');


dotenv.config();

// Import database and routes
const db = require('./models');
const inquiryRouter = require('./routes/inquiry.routes');


const app = express();
const PORT = process.env.PORT || 4000;

// Middleware
app.use(cors({ origin: '*' }));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Routes
app.use('/webApi/v1', inquiryRouter);


// Sync Database and Start Server
db.sequelize.sync({ force: false })
  .then(() => {
    console.log('✅ Database connected!');

    app.listen(PORT, () => {
      console.log(` Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error(' Unable to connect to the database:', err);
  });
