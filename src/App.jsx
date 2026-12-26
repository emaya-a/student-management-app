import { useState } from "react";
import "./App.css";
import StudentForm from "./components/StudentForm";
import StudentList from "./components/StudentList";

function App() {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    name: "",
    email: "",
    course: "",
    phone: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !form.name.trim() ||
      !form.email.trim() ||
      !form.course.trim() ||
      !form.phone.trim()
    ) {
      alert("Please fill in all fields.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      alert("Please enter a valid email address.");
      return;
    }

    if (!/^\d{10}$/.test(form.phone)) {
      alert("Phone number must contain 10 digits.");
      return;
    }

    if (editingId !== null) {
      setStudents(
        students.map((student) =>
          student.id === editingId
            ? { ...form, id: editingId }
            : student
        )
      );
      setEditingId(null);
    } else {
      setStudents([...students, { ...form, id: Date.now() }]);
    }

    setForm({ name: "", email: "", course: "", phone: "" });
  };

  const handleEdit = (student) => {
    setForm({
      name: student.name,
      email: student.email,
      course: student.course,
      phone: student.phone,
    });
    setEditingId(student.id);
  };

  const handleDelete = (id) => {
    if (window.confirm("Delete this student?")) {
      setStudents(students.filter((student) => student.id !== id));

      if (editingId === id) {
        setEditingId(null);
        setForm({ name: "", email: "", course: "", phone: "" });
      }
    }
  };

  return (
    <div className="app">
      <header className="header">
        <h1>Student Management System</h1>
        <p>Register, manage and organize student details</p>
      </header>

      <main className="container">
        <StudentForm
          form={form}
          onChange={handleChange}
          onSubmit={handleSubmit}
          editingId={editingId}
        />

        <StudentList
          students={students}
          search={search}
          onSearchChange={setSearch}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </main>
    </div>
  );
}

export default App;