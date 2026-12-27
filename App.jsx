import { useState, useEffect } from "react";
import StudentForm from "./components/StudentForm";
import SearchBar from "./components/SearchBar";
import StudentList from "./components/StudentList";
import "./App.css";

const STORAGE_KEY = "student_management_records";

const sampleStudents = [
  {
    id: 1,
    name: "Aarav Sharma",
    email: "aarav.sharma@example.com",
    phone: "9876543210",
    age: "21",
    course: "B.Tech CSE",
    gender: "Male",
  },
  {
    id: 2,
    name: "Priya Verma",
    email: "priya.verma@example.com",
    phone: "9123456789",
    age: "20",
    course: "Data Science",
    gender: "Female",
  },
];

function App() {
  const [students, setStudents] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : sampleStudents;
  });

  const [currentPage, setCurrentPage] = useState("form"); // "form" or "students"
  const [searchQuery, setSearchQuery] = useState("");
  const [editingStudent, setEditingStudent] = useState(null);
  const [studentToDelete, setStudentToDelete] = useState(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
  }, [students]);

  const handleSaveStudent = (studentData) => {
    if (editingStudent) {
      setStudents((prev) =>
        prev.map((s) =>
          s.id === editingStudent.id ? { ...studentData, id: s.id } : s
        )
      );
      setEditingStudent(null);
      setCurrentPage("students");
    } else {
      const newStudent = { ...studentData, id: Date.now() };
      setStudents((prev) => [newStudent, ...prev]);
    }
  };

  const handleEditClick = (student) => {
    setEditingStudent(student);
    setCurrentPage("form");
  };

  const handleCancelEdit = () => {
    setEditingStudent(null);
  };

  const confirmDelete = () => {
    if (!studentToDelete) return;
    setStudents((prev) => prev.filter((s) => s.id !== studentToDelete.id));
    if (editingStudent && editingStudent.id === studentToDelete.id) {
      setEditingStudent(null);
    }
    setStudentToDelete(null);
  };

  const filteredStudents = students.filter((student) => {
    const query = searchQuery.toLowerCase();
    return (
      student.name.toLowerCase().includes(query) ||
      student.email.toLowerCase().includes(query) ||
      student.course.toLowerCase().includes(query)
    );
  });

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Student Registration & Management</h1>
      </header>

      <main className="page-wrapper">
        {currentPage === "form" ? (
          <div className="form-page">
            <StudentForm
              onSave={handleSaveStudent}
              editingStudent={editingStudent}
              onCancelEdit={handleCancelEdit}
              onViewStudents={() => setCurrentPage("students")}
              studentCount={students.length}
            />
          </div>
        ) : (
          <section className="card list-card">
            <div className="directory-header">
              <h2>Registered Students</h2>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => {
                  setEditingStudent(null);
                  setCurrentPage("form");
                }}
              >
                ← Back to Registration Form
              </button>
            </div>

            <SearchBar
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              totalCount={students.length}
              filteredCount={filteredStudents.length}
            />
            <StudentList
              students={filteredStudents}
              onEdit={handleEditClick}
              onDelete={setStudentToDelete}
            />
          </section>
        )}
      </main>

      {studentToDelete && (
        <div className="modal-overlay">
          <div className="modal-card">
            <h3>Delete Student Record?</h3>
            <p>
              Are you sure you want to delete{" "}
              <strong>{studentToDelete.name}</strong>? This action cannot be
              undone.
            </p>
            <div className="modal-actions">
              <button
                className="btn btn-secondary"
                onClick={() => setStudentToDelete(null)}
              >
                Cancel
              </button>
              <button className="btn btn-delete-lg" onClick={confirmDelete}>
                Yes, Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;