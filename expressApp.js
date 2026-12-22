import express from 'express';

const app = express();
const PORT = 4000;

// Middleware to read JSON request bodies.
app.use(express.json());

// Part A uses an in-memory JavaScript array (no database).
let students = [
  {
    id: 1,
    name: 'Aarav Mehta',
    department: 'CSE',
    city: 'Delhi',
    marks: 78,
    attendance: 85
  },
  {
    id: 2,
    name: 'Neha Singh',
    department: 'IT',
    city: 'Noida',
    marks: 91,
    attendance: 92
  },
  {
    id: 3,
    name: 'Rohan Gupta',
    department: 'CSE',
    city: 'Gurugram',
    marks: 54,
    attendance: 60
  }
];

// Q1: HTML responses
app.get('/', (req, res) => {
  res.status(200).send(`
    <!DOCTYPE html>
    <html>
      <head><title>Department Home</title></head>
      <body>
        <h1>Welcome to the Student Record Management System</h1>
        <p>Welcome to the College Department Office.</p>
      </body>
    </html>
  `);
});

app.get('/about', (req, res) => {
  res.status(200).send(`
    <!DOCTYPE html>
    <html>
      <head><title>About Department</title></head>
      <body>
        <h1>ABES Engineering College</h1>
        <p>Department Office Timings: Monday to Friday, 9:00 AM to 5:00 PM.</p>
      </body>
    </html>
  `);
});

// Q2: JSON responses
app.get('/students', (req, res) => {
  res.status(200).json(students);
});

// Keep /students/count before /students/:id.
app.get('/students/count', (req, res) => {
  res.status(200).json({ total: students.length });
});

app.get('/students/:id', (req, res) => {
  const studentId = Number(req.params.id);
  const student = students.find((item) => item.id === studentId);

  if (!student) {
    return res.status(404).json({ message: 'Student not found' });
  }

  return res.status(200).json(student);
});

// Q3: Add a student
app.post('/students', (req, res) => {
  const { id, name, department, city, marks, attendance } = req.body ?? {};

  if (
    id === undefined || id === null ||
    !name || !department || !city ||
    marks === undefined || attendance === undefined
  ) {
    return res.status(400).json({ message: 'All fields are required' });
  }

  if (typeof marks !== 'number' || marks < 0 || marks > 100) {
    return res.status(400).json({ message: 'Marks must be a number between 0 and 100' });
  }

  if (students.some((item) => item.id === Number(id))) {
    return res.status(409).json({ message: 'Student ID already exists' });
  }

  const newStudent = {
    id: Number(id),
    name,
    department,
    city,
    marks,
    attendance
  };

  students.push(newStudent);
  return res.status(201).json({
    message: 'Student added successfully',
    student: newStudent
  });
});

// Update student details without changing the ID.
app.put('/students/:id', (req, res) => {
  const studentId = Number(req.params.id);
  const student = students.find((item) => item.id === studentId);

  if (!student) {
    return res.status(404).json({ message: 'Student not found' });
  }

  const { id, ...updates } = req.body ?? {};
  if (updates.marks !== undefined &&
      (typeof updates.marks !== 'number' || updates.marks < 0 || updates.marks > 100)) {
    return res.status(400).json({ message: 'Marks must be a number between 0 and 100' });
  }

  Object.assign(student, updates);
  return res.status(200).json({
    message: 'Student updated successfully',
    student
  });
});

// Delete a student.
app.delete('/students/:id', (req, res) => {
  const studentId = Number(req.params.id);
  const studentIndex = students.findIndex((item) => item.id === studentId);

  if (studentIndex === -1) {
    return res.status(404).json({ message: 'Student not found' });
  }

  const deletedStudent = students.splice(studentIndex, 1)[0];
  return res.status(200).json({
    message: 'Student deleted successfully',
    student: deletedStudent
  });
});

// Q4: Unknown route handler.
app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

// Error-handling middleware: invalid JSON -> 400; other errors -> 500.
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({ message: 'Invalid JSON in request body' });
  }

  console.error(err);
  return res.status(500).json({ message: 'Internal server error' });
});

app.listen(PORT, () => {
  console.log(`Express Server running at http://localhost:${PORT}`);
});
