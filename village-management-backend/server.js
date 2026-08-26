const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');
dotenv.config();

const app = express();

app.use(express.json());
app.use(cors());


app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/households', require('./routes/householdRoutes'));
app.use('/api/members', require('./routes/memberRoutes'));
app.use('/api/complaints', require('./routes/complaintRoutes'));
app.use("/api/wards", require('./routes/wardRoutes'));
app.use("/api/analytics", require("./routes/analyticsRoutes"));
app.use("/api/my",require("./routes/myRoutes"));
app.get('/api/test', (req, res) => {
    res.json({ message: 'API is working' });
});

const PORT = process.env.PORT || 5000;

connectDB();

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});