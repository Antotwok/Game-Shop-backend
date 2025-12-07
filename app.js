const express = require('express');
const app = express();
const dotenv = require('dotenv');
const path = require('path');
const connectDatabase = require('./config/ConnectDatabase');
const cors = require('cors');
app.use(cors({ origin: 'http://localhost:4200' }));

// Load environment variables
dotenv.config({path: path.join(__dirname, 'config', 'config.env') });

const products = require('./routes/product');
const orders = require('./routes/order');

connectDatabase();

app.use(express.json());
app.use('/api/v1/',products);
app.use('/api/v1/',orders)

// Start the server
app.listen(process.env.PORT, () => {
    console.log(`Server listening on Port ${process.env.PORT} in ${process.env.NODE_ENV}`);
});
