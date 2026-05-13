const express = require("express");

const app = express();

app.use(express.json());

const students = [
  {
    id: 1,
    name: "Sakshi",
    course: "BCA",
  },
  {
    id: 2,
    name: "Rahul",
    course: "MCA",
  },
];

// Home Route
app.get("/", (req, res) => {
  res.send("Student API Running...");
});

// Get All Students API
app.get("/students", (req, res) => {
  try {

    return res.status(200).json({
      success: true,
      message: "Students fetched successfully",
      count: students.length,
      data: students,
    });

  } catch (error) {

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
      error: error.message,
    });

  }
});

// Create Student API
app.post("/students", (req, res) => {

  try {

    // Client se data lena
    const newStudent = req.body;

    // Array me add karna
    students.push(newStudent);

    // Response bhejna
    return res.status(201).json({
      success: true,
      message: "Student Added Successfully",
      data: newStudent,
    });

  } catch (error) {

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
      error: error.message,
    });

  }

});

// Get Single Student By ID
app.get("/students/:id", (req, res) => {

  try {

    // URL se id lena
    const studentId = req.params.id;

    // Matching student find karna
    const student = students.find((item) => item.id == studentId);

    // Agar student nahi mila
    if (!student) {

      return res.status(404).json({
        success: false,
        message: "Student Not Found",
      });

    }

    // Student mil gaya
    return res.status(200).json({
      success: true,
      message: "Student fetched successfully",
      data: student,
    });

  } catch (error) {

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
      error: error.message,
    });

  }

});

// Update Student API
app.put("/students/:id", (req, res) => {

  try {

    // URL se id lena
    const studentId = req.params.id;

    // Body se updated data lena
    const updatedData = req.body;

    // Student find karna
    const student = students.find((item) => item.id == studentId);

    // Agar student nahi mila
    if (!student) {

      return res.status(404).json({
        success: false,
        message: "Student Not Found",
      });

    }

    // Student update karna
    student.name = updatedData.name || student.name;

    student.course = updatedData.course || student.course;

    // Response
    return res.status(200).json({
      success: true,
      message: "Student Updated Successfully",
      data: student,
    });

  } catch (error) {

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
      error: error.message,
    });

  }

});

// Delete Student API
app.delete("/students/:id", (req, res) => {

  try {

    // URL se id lena
    const studentId = req.params.id;

    // Student find karna
    const student = students.find((item) => item.id == studentId);

    // Agar student nahi mila
    if (!student) {

      return res.status(404).json({
        success: false,
        message: "Student Not Found",
      });

    }

    // Filter karke new array banana
    const filteredStudents = students.filter(
      (item) => item.id != studentId
    );

    // Original array empty karna
    students.length = 0;

    // New data wapas add karna
    students.push(...filteredStudents);

    // Response
    return res.status(200).json({
      success: true,
      message: "Student Deleted Successfully",
      data: students,
    });

  } catch (error) {

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
      error: error.message,
    });

  }

});

// jbjhbhj
app.delete("/students/name/:name", (req, res) => {

  const studentName = req.params.name;

  const filteredStudents = students.filter(
    (item) => item.name !== studentName || item.id
  );

  students.length = 0;

  students.push(...filteredStudents);

  return res.status(200).json({
    success: true,
    message: "Student Deleted Successfully",
    data: students,
  });

});
app.listen(3000, () => {
  console.log("Server Started On Port 3000");
});



/** 
 * Final APIs
CRUD Operation	Method	Endpoint
Create Student	POST	/students
Get All Students	GET	/students
Get Single Student	GET	/students/:id
Update Student	PUT	/students/:id
Delete Student	DELETE	/students/:id
 */