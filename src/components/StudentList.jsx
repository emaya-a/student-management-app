function StudentList({
  students,
  search,
  onSearchChange,
  onEdit,
  onDelete,
}) {
  const filteredStudents = students.filter((student) =>
    `${student.name} ${student.email} ${student.course}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <section className="list-card">
      <div className="list-heading">
        <h2>Registered Students</h2>
        <span>Total: {students.length}</span>
      </div>

      <input
        className="search"
        placeholder="Search by name, email or course..."
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
      />

      {filteredStudents.length === 0 ? (
        <p className="empty">
          No students found. Register a student to begin.
        </p>
      ) : (
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Course</th>
                <th>Phone</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredStudents.map((student) => (
                <tr key={student.id}>
                  <td>{student.name}</td>
                  <td>{student.email}</td>
                  <td>{student.course}</td>
                  <td>{student.phone}</td>
                  <td>
                    <button
                      className="edit-btn"
                      onClick={() => onEdit(student)}
                    >
                      Edit
                    </button>

                    <button
                      className="delete-btn"
                      onClick={() => onDelete(student.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default StudentList;