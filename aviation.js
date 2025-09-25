const express = require('express');
const mongoose = require('mongoose');
const userRoutes = require('./routes/userRoutes');
const aviation = express();


const dotenv = require('dotenv');
dotenv.config();



//DB connection
const dbURI = process.env.MONGODB_URLLINK;
mongoose.connect(dbURI)
.then(() => console.log("DB Connected successfully...."))
.catch((err) => console.error('Could not connect to the DB. Please try again!', err));


//middleware function
aviation.use(express.json());

aviation.get('/', (req, res) => {
    res.send('Hello World from the server');
});

// API endpoints
aviation.use('/api/auth', userRoutes);

const port = process.env.PORT;
aviation.listen(port, () => console.log(`Server is running on http://localhost:${port}`));