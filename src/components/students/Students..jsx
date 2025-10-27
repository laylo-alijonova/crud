import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addStudent, deleteStudent, editStudent } from "../../redux/studentSlice";

export default function Students() {
  const students = useSelector((state) => state.students.students);
  const dispatch = useDispatch();

  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ name: "", email: "", phone: "", enroll: "", admission: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name) return alert("Ism kiriting!");
    if (editing) {
      dispatch(editStudent({ id: editing, ...form, payment: 0 }));
    } else {
      dispatch(addStudent({ id: Date.now(), ...form, payment: 0, photo: "https://i.pravatar.cc/50" }));
    }
    setForm({ name: "", email: "", phone: "", enroll: "", admission: "" });
    setEditing(null);
    setShowForm(false);
  };

  return (
    <div className="content">
      <div className="header">
        <h2>Students List</h2>
        <button className="add-btn" onClick={() => setShowForm(true)}>+ Add New Student</button>
      </div>

      <table>
        <thead>
          <tr>
            <th>Photo</th>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Enroll Number</th>
            <th>Date of Admission</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s) => (
            <tr key={s.id}>
              <td>
                <img src={s.photo} alt={s.name} className="student-photo" />
              </td>
              <td>{s.name}</td>
              <td>{s.email}</td>
              <td>{s.phone}</td>
              <td>{s.enroll}</td>
              <td>{s.admission}</td>
              <td>
                <button className='buttn' onClick={() => { setEditing(s.id); setForm(s); setShowForm(true); }}>✏️</button>
                <button onClick={() => dispatch(deleteStudent(s.id))}>🗑️</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {showForm && (
        <div className="modal">
          <div className="modal-content">
            <h3>{editing ? "Edit Student" : "Add Student"}</h3>
            <form onSubmit={handleSubmit}>
              <input placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              <input placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
              <input placeholder="Phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
              <input placeholder="Enroll Number" value={form.enroll} onChange={(e) => setForm({ ...form, enroll: e.target.value })} />
              <input placeholder="Date of Admission" value={form.admission} onChange={(e) => setForm({ ...form, admission: e.target.value })} />
              <div className="form-btns">
                <button type="button" onClick={() => setShowForm(false)}>x</button>
                <button type="submit">Save</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
