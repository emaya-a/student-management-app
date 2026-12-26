function StudentForm({ form, onChange, onSubmit, editingId }) {
  return (
    <section className="form-card">
      <h2>
        {editingId !== null ? "Edit Student" : "Student Registration"}
      </h2>

      <form onSubmit={onSubmit}>
        <label>Full Name</label>
        <input
          name="name"
          value={form.name}
          onChange={onChange}
          placeholder="Enter student name"
          required
        />

        <label>Email Address</label>
        <input
          type="email"
          name="email"
          value={form.email}
          onChange={onChange}
          placeholder="Enter email address"
          required
        />

        <label>Course</label>
        <input
          name="course"
          value={form.course}
          onChange={onChange}
          placeholder="Enter course name"
          required
        />

        <label>Phone Number</label>
        <input
          type="tel"
          name="phone"
          value={form.phone}
          onChange={onChange}
          placeholder="10-digit phone number"
          maxLength="10"
          required
        />

        <button type="submit" className="submit-btn">
          {editingId !== null ? "Update Student" : "Register Student"}
        </button>
      </form>
    </section>
  );
}

export default StudentForm;