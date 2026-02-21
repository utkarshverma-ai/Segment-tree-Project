const express = require('express');
const connectDB = require('./src/config/db');

const app = express();
app.use(express.json());

connectDB();

app.get('/', (req, res) => {
    res.send("Segment Tree Aggregation Handler Running");
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});