const express = require('express');

require('dotenv').config();

const db = require('./config/db');
const userRoutes = require('./routes/userRoutes');

const app = express();
app.use(express.json());
app.use('/api/users', userRoutes);

app.get('/', (req, res) => {
    res.send('Blog API is Running');
});

const port = process.env.PORT || 5000

app.listen(port, () => {
    console.log(`Server Is Running on Port: ${port}`)
});
