import { useState, useEffect } from "react";

const initialForm = {
  name: "",
  email: "",
  phone: "",
  age: "",
  course: "B.Tech CSE",
  gender: "Male",
};

function StudentForm({ onSave, editingStudent, onCancelEdit, onViewStudents, studentCount }) {
  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editingStudent) {
      setFormData(editingStudent);
      setErrors({});
    } else {
      setFormData(initialForm);
    }
  }, [editingStudent]);

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Full name is required.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim()))
      newErrors.email = "Enter a valid email address.";
    if (!/^\d{10}$/.test(formData.phone.trim()))
      newErrors.phone = "Phone number must be exactly 10 digits.";
    const ageNum = Number(formData.age);
    if (!formData.age || ageNum < 15 || ageNum > 80)
      newErrors.age = "Age must be between 15 and 80.";
    if (!formData.course.trim()) newErrors.course = "Please select a course.";
    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    onSave(formData);
    setFormData(initialForm);
    setErrors({});
  };

  return (
    <div className="card form-card">
      <h2>{editingStudent ? "Edit Student" : "Register New Student"}</h2>

      <form onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label htmlFor="name">Full Name</label>
          <input
            id="name"
            name="name"
            type="text"
            placeholder="e.g. Aarav Sharma"
            value={formData.name}
            onChange={handleChange}
          />
          {errors.name && <span className="error">{errors.name}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="email">Email Address</label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="e.g. aarav@example.com"
            value={formData.email}
            onChange={handleChange}
          />
          {errors.email && <span className="error">{errors.email}</span>}
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="phone">Phone (10 digits)</label>
            <input
              id="phone"
              name="phone"
              type="text"
              maxLength="10"
              placeholder="9876543210"
              value={formData.phone}
              onChange={handleChange}
            />
            {errors.phone && <span className="error">{errors.phone}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="age">Age</label>
            <input
              id="age"
              name="age"
              type="number"
              placeholder="20"
              value={formData.age}
              onChange={handleChange}
            />
            {errors.age && <span className="error">{errors.age}</span>}
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="course">Course</label>
            <select
              id="course"
              name="course"
              value={formData.course}
              onChange={handleChange}
            >
              <option value="B.Tech CSE">B.Tech CSE</option>
              <option value="B.Tech IT">B.Tech IT</option>
              <option value="BCA">BCA</option>
              <option value="MCA">MCA</option>
              <option value="Data Science">Data Science</option>
            </select>
            {errors.course && <span className="error">{errors.course}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="gender">Gender</label>
            <select
              id="gender"
              name="gender"
              value={formData.gender}
              onChange={handleChange}
            >
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
          </div>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            {editingStudent ? "Update Student" : "Register Student"}
          </button>
          {editingStudent && (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onCancelEdit}
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      <div className="form-footer-link">
        <button type="button" className="link-btn" onClick={onViewStudents}>
          View Registered Students ({studentCount}) →
        </button>
      </div>
    </div>
  );
}

export default StudentForm;