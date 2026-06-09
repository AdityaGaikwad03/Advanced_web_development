// Write a program to implement CRUD operations on MongoDB  
const mongoose = require('mongoose');
// Connect to MongoDB
mongoose.connect('mongodb://localhost:27017/prac7', { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.log(err));
const studentSchema = new mongoose.Schema({
    name: String,
    age: Number,
    address: String
});
const Student = mongoose.model('Student', studentSchema);
async function performCRUDOperations() {
    // Create
    const newStudent = new Student({ name: "Amit Kumar", age: 22, address: "Delhi" });
    await newStudent.save();
    console.log("Student Created:", newStudent);
    // Read
    const students = await Student.find();
    console.log("All Students:", students);
    // Update
    const updatedStudent = await Student.findOneAndUpdate({ name: "Amit Kumar" }, { age: 23 }, { new: true });
    console.log("Student Updated:", updatedStudent);
    // Delete
    await Student.deleteOne({ name: "Amit Kumar" });
    console.log("Student Deleted");
    mongoose.disconnect();
}