//import express module
import express from "express";

//import dotenv module
import dotenv from "dotenv";

// Create an instance of the express app
const app = express();

dotenv.config();

// Built in middlware
app.use(express.json());

// Port number where the server will be run
const port = process.env.port || 8080;

const name = 'Adams Kuyateh'
const age = 32
const course = 'Software Engineer'

const students = [
    {
    id: 1,
    name: "John Blesson Rowe",
    age: 31,
    course: "Software Engineer"
},
{
    id: 2,
    name: "Mary Doe",
    age: 28,
    course: "Data Science"
},
{
    id: 3,
    name: "Adams Kuyateh",
    age: 32,
    course: "Data Science"
},
]

// app.Method('path', (req,req))
// Get, Post , Put , Patch, delete
app.get("/", (req, res) => {
    // res.send(`Hello, My name is ${name}, I am ${age} years old, and I am studying ${course}`)
    res.status(200).json({
        students
    })
})

app.get("/student/:id", (req, res) => {
    const id = parseInt(req.params.id);

    const student = students.find(s => s.id === id);

    if(!student) {
        return res.status(404).json({
            message: "Student not found."
        })
    }

    res.status (200).json(student)

});

// Create a post for student


// Start the server and listen for requests on the given port
app.listen(port, () => {
    console.log(`Server is running port ${port}`)
})