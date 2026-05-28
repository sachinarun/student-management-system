import { useEffect, useState } from "react";
import axios from "axios";

function App() {

  const [students, setStudents] = useState([]);

  const [editId, setEditId] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    rollno: "",
    department: "",
    cgpa: "",
    email: ""
  });

  // FETCH STUDENTS

  const fetchStudents = async () => {

    const res = await axios.get(
      "http://localhost:5000/allstudents"
    );

    setStudents(res.data);

  };

  useEffect(() => {

    fetchStudents();

  }, []);

  // HANDLE INPUT CHANGE

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });

  };

  // ADD / UPDATE STUDENT

  const addStudent = async () => {

    if (editId) {

      await axios.put(
        `http://localhost:5000/students/${editId}`,
        formData
      );

      setEditId(null);

    } else {

      await axios.post(
        "http://localhost:5000/students",
        formData
      );

    }

    fetchStudents();

    setFormData({
      name: "",
      rollno: "",
      department: "",
      cgpa: "",
      email: ""
    });

  };

  // DELETE STUDENT

  const deleteStudent = async (id) => {

    await axios.delete(
      `http://localhost:5000/students/${id}`
    );

    fetchStudents();

  };

  return (

    <div className="min-h-screen bg-gray-100 p-10">

      <div className="max-w-6xl mx-auto">

        {/* TITLE */}

        <h1 className="text-4xl font-bold text-center mb-10">
          Student Management System
        </h1>

        {/* DASHBOARD */}

        <div className="grid md:grid-cols-3 gap-5 mb-10">

          <div className="bg-blue-500 text-white p-6 rounded-xl shadow-lg">

            <h2 className="text-2xl font-bold">
              Total Students
            </h2>

            <p className="text-4xl mt-3">
              {students.length}
            </p>

          </div>

          <div className="bg-green-500 text-white p-6 rounded-xl shadow-lg">

            <h2 className="text-2xl font-bold">
              CSE Students
            </h2>

            <p className="text-4xl mt-3">

              {

                students.filter(
                  (s) => s.department === "CSE"
                ).length

              }

            </p>

          </div>

          <div className="bg-purple-500 text-white p-6 rounded-xl shadow-lg">

            <h2 className="text-2xl font-bold">
              Average CGPA
            </h2>

            <p className="text-4xl mt-3">

              {

                students.length > 0

                  ?

                  (

                    students.reduce(
                      (acc, s) => acc + Number(s.cgpa),
                      0
                    ) / students.length

                  ).toFixed(2)

                  :

                  0

              }

            </p>

          </div>

        </div>

        {/* FORM */}

        <div className="bg-white p-6 rounded-xl shadow-md">

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

            <input
              type="text"
              name="name"
              placeholder="Enter Name"
              value={formData.name}
              onChange={handleChange}
              className="border p-3 rounded-lg"
            />

            <input
              type="text"
              name="rollno"
              placeholder="Enter Roll Number"
              value={formData.rollno}
              onChange={handleChange}
              className="border p-3 rounded-lg"
            />

            <input
              type="text"
              name="department"
              placeholder="Enter Department"
              value={formData.department}
              onChange={handleChange}
              className="border p-3 rounded-lg"
            />

            <input
              type="number"
              name="cgpa"
              placeholder="Enter CGPA"
              value={formData.cgpa}
              onChange={handleChange}
              className="border p-3 rounded-lg"
            />

            <input
              type="email"
              name="email"
              placeholder="Enter Email"
              value={formData.email}
              onChange={handleChange}
              className="border p-3 rounded-lg md:col-span-2"
            />

          </div>

          <button
            onClick={addStudent}
            className="bg-black text-white px-6 py-3 rounded-lg mt-5"
          >

            {editId ? "Update Student" : "Add Student"}

          </button>

        </div>

        {/* STUDENT LIST */}

        <div className="grid md:grid-cols-2 gap-5 mt-10">

          {

            students.map((student) => (

              <div
                key={student._id}
                className="bg-white p-5 rounded-xl shadow-md"
              >

                <h2 className="text-2xl font-bold">
                  {student.name}
                </h2>

                <p className="mt-2">
                  Roll No: {student.rollno}
                </p>

                <p>
                  Department: {student.department}
                </p>

                <p>
                  CGPA: {student.cgpa}
                </p>

                <p>
                  Email: {student.email}
                </p>

                <div className="flex gap-3 mt-4">

                  <button

                    onClick={() => {

                      setFormData({
                        name: student.name,
                        rollno: student.rollno,
                        department: student.department,
                        cgpa: student.cgpa,
                        email: student.email
                      });

                      setEditId(student._id);

                    }}

                    className="bg-blue-500 text-white px-4 py-2 rounded-lg"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => deleteStudent(student._id)}
                    className="bg-red-500 text-white px-4 py-2 rounded-lg"
                  >
                    Delete
                  </button>

                </div>

              </div>

            ))

          }

        </div>

      </div>

    </div>

  );

}

export default App;