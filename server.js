
const express = require("express");

const app = express();

app.use(express.json());

// Employee data
let employees = [
    {
        id: 1,
        name: "Aryan",
        role: "MERN Stack Developer"
    },
    {
        id: 2,
        name: "Rahul",
        role: "Backend Developer"
    }
];

// Home API
app.get("/", (req, res) => {
    res.send("Welcome to Ncircle Dummy Project!");
});

// Search employee by name
app.get("/employees/search", (req, res) => {
    const name = req.query.name;

    const result = employees.filter((employee) =>
        employee.name.toLowerCase().includes(name.toLowerCase())
    );

    res.json(result);
});

// Add new employee API
app.post("/employees", (req, res) => {
    const newEmployee = req.body;

    employees.push(newEmployee);

    res.status(201).json({
        message: "Employee added successfully",
        employee: newEmployee
    });
});

// Server configuration
const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
