import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addPayment } from "../../redux/studentSlice"; 

export default function Payment() {
  const students = useSelector((state) => state.students.students);
  const dispatch = useDispatch();
  const [form, setForm] = useState({ id: "", amount: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.id || !form.amount) return alert("To'liq kiriting");
    dispatch(addPayment({ id: Number(form.id), amount: Number(form.amount) }));
    setForm({ id: "", amount: "" });
  };

  return (
    <div className="content">
      <h2>Payments</h2>

      <form onSubmit={handleSubmit} className="pay-form">
       
       
      </form>

      <table>
        <thead>
          <tr><th>Name</th><th>Email</th><th>Total Paid</th></tr>
        </thead>
        <tbody>
          {students.map((s) => (
            <tr key={s.id}>
              <td>{s.name}</td>
              <td>{s.email}</td>
              <td>{s.payment}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
