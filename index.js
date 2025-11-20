const express = require("express");
const app = express();

app.use(express.json());

let students = [
  { id: 1, name: "Farhan", marks: 95 }
];

app.get("/", (req, res) => {
  res.send("Student Record Manager running. Use /students");
});


app.get("/students", (req, res) => {
  res.json(students);
});


app.post("/students", (req, res) => {
  const newStudent = {
    id: students.length + 1,  
    name: req.body.name,      
    marks: req.body.marks     
  };

  students.push(newStudent);  
  res.json(newStudent);       
});


app.get("/students/:id", (req, res) => {
  const id = Number(req.params.id);        
  const student = students.find(s => s.id === id); 
  if (student) {
    res.json(student);
  } else {
    res.status(404).json({ message: "Student not found" });
  }
});


app.listen(3000, () => {
  console.log("Server running on port 3000");
});
