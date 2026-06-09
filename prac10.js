const express = require('express');
const mongoose = require('mongoose');
const path = require('path');

const app = express();

// Middleware to parse form data
app.use(express.urlencoded({ extended: true }));

// MongoDB Connection
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/labDB';
mongoose.connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('Connected to MongoDB...'))
  .catch(err => console.error('Connection failed', err));

// Define Schema and Model
const studentSchema = new mongoose.Schema({
  name: String,
  email: String,
  course: String
});
const Student = mongoose.model('Student', studentSchema);

// Serve static files (index.html)
app.use(express.static(path.join(__dirname)));

// Route to handle Form Submission
app.post('/add-student', async (req, res) => {
  const { name, email, course } = req.body;
  if (!name || !email || !course) {
    return res.status(400).send('All fields are required');
  }

  const newStudent = new Student({ name, email, course });
  try {
    await newStudent.save();
    res.send("<h2>Data successfully inserted into MongoDB!</h2><a href='/prac10.html'>Go Back</a>");
  } catch (err) {
    res.status(500).send('Error inserting data: ' + err);
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`Server started on http://localhost:${PORT}`));
