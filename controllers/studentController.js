let students = [
  { id: 1, name: "Aman", course: "BTech CS", age: 20 },
  { id: 2, name: "Rahul", course: "BCA", age: 21 }
];

let nextId = 3;

// GET /students
const getAllStudents = (req, res) => {
  res.status(200).json(students);
};

// GET /students/:id
const getStudentById = (req, res) => {
  const id = Number(req.params.id);

  if (isNaN(id)) {
    return res.status(400).json({ message: "Invalid student ID" });
  }

  const student = students.find((s) => s.id === id);

  if (!student) {
    return res.status(404).json({ message: "Student not found" });
  }

  res.status(200).json(student);
};

// POST /students
const createStudent = (req, res) => {
  const { name, course, age } = req.body;

  if (!name || !course || !age) {
    return res.status(400).json({
      message: "Name, course and age are required"
    });
  }

  const newStudent = {
    id: nextId++,
    name,
    course,
    age
  };

  students.push(newStudent);

  res.status(201).json({
    message: "Student created successfully",
    student: newStudent
  });
};

// PUT /students/:id
const updateStudent = (req, res) => {
  const id = Number(req.params.id);

  if (isNaN(id)) {
    return res.status(400).json({ message: "Invalid student ID" });
  }

  const student = students.find((s) => s.id === id);

  if (!student) {
    return res.status(404).json({ message: "Student not found" });
  }

  const { name, course, age } = req.body;

  if (name) student.name = name;
  if (course) student.course = course;
  if (age) student.age = age;

  res.status(200).json({
    message: "Student updated successfully",
    student
  });
};

// DELETE /students/:id
const deleteStudent = (req, res) => {
  const id = Number(req.params.id);

  if (isNaN(id)) {
    return res.status(400).json({ message: "Invalid student ID" });
  }

  const index = students.findIndex((s) => s.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "Student not found" });
  }

  students.splice(index, 1);

  res.status(200).json({
    message: "Student deleted successfully"
  });
};

module.exports = {
  getAllStudents,
  getStudentById,
  createStudent,
  updateStudent,
  deleteStudent
};