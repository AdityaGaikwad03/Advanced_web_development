// Write a program to implement MongoDB data models Aim:To design and implement structured data models in MongoDB using the Mongoose library, demonstrating both Embedded Documents (One-to-One) and Reference Models (One-to-Many). 
const mongoose = require('mongoose');

// Connect to MongoDB
mongoose.connect('mongodb://localhost:27017/prac7', { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.log(err));

const addressSchema = new mongoose.Schema({     
    street: String,     
    city: String,     
    zip: Number 
});  
const studentSchema = new mongoose.Schema({     
    name: String,     
    age: Number,     
    address: addressSchema 
});  
const Student = mongoose.model('Student', studentSchema); 

const teacherSchema = new mongoose.Schema({     
    name: String,     
    department: String 
}); 
const Teacher = mongoose.model('Teacher', teacherSchema);  
const courseSchema = new mongoose.Schema({     
    title: String,     
    credits: Number,     
    instructor: {         
        type: mongoose.Schema.Types.ObjectId,         
        ref: 'Teacher'
    } 
}); 
const Course = mongoose.model('Course', courseSchema); 

async function createDataModels() {
      const student = new Student({        
        name: "Rahul Sharma",        
        age: 21,         
        address: { street: "MG Road", city: "Mumbai", zip: 400001 }     
    });     
    await student.save();     
    console.log("Embedded Student Record Created"); 

    const teacher = new Teacher({ name: "Dr. Smith", department: "MCA" });     
    await teacher.save();      
    const course = new Course({         
        title: "Advanced Web Development",         
        credits: 4,         
        instructor: teacher._id 
    });     
    await course.save();     
    console.log("Referenced Course Record Created");      
    mongoose.disconnect(); 
}  
createDataModels(); 