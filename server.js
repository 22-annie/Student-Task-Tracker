const courseRoutes = require('./routes/courses');
const assignmentRoutes = require('./routes/assignments');
const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());
app.use('/api/courses', courseRoutes);
app.use('/api/assignments', assignmentRoutes);
app.use(express.static('public'));

app.get('/', (req, res) => {
    res.send('Student Task Tracker Server is Running!');
});

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});