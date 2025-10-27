import { createSlice } from "@reduxjs/toolkit";

const studentSlice = createSlice({
  name: "students",
  initialState: {
    students: [
      { id: 1, name: "Ali", email: "ali@gmail.com", phone: "901234567", enroll: "ENR001", admission: "2024-02-01", payment: 200, photo: "https://i.pravatar.cc/50?img=1" },
      { id: 2, name: "Laylo", email: "laylo@gmail.com", phone: "901112233", enroll: "ENR002", admission: "2024-02-03", payment: 150, photo: "https://i.pravatar.cc/50?img=2" },
      { id: 3, name: "Sardor", email: "sardor@gmail.com", phone: "901223344", enroll: "ENR003", admission: "2024-02-05", payment: 300, photo: "https://i.pravatar.cc/50?img=3" },
      { id: 4, name: "Madina", email: "madina@gmail.com", phone: "901334455", enroll: "ENR004", admission: "2024-02-07", payment: 100, photo: "https://i.pravatar.cc/50?img=4" },
      { id: 5, name: "Javlon", email: "javlon@gmail.com", phone: "901445566", enroll: "ENR005", admission: "2024-02-09", payment: 250, photo: "https://i.pravatar.cc/50?img=5" },
      { id: 6, name: "Dilnoza", email: "dilnoza@gmail.com", phone: "901556677", enroll: "ENR006", admission: "2024-02-11", payment: 180, photo: "https://i.pravatar.cc/50?img=6" },
      
    ],
  },
  reducers: {
    addStudent: (state, action) => {
      state.students.push(action.payload);
    },
    deleteStudent: (state, action) => {
      state.students = state.students.filter((s) => s.id !== action.payload);
    },
    editStudent: (state, action) => {
      const index = state.students.findIndex((s) => s.id === action.payload.id);
      if (index !== -1) state.students[index] = action.payload;
    },
    addPayment: (state, action) => {
      const student = state.students.find((s) => s.id === action.payload.id);
      if (student) {
        student.payment = (student.payment || 0) + action.payload.amount;
      }
    },
  },
});

export const { addStudent, deleteStudent, editStudent, addPayment } = studentSlice.actions;
export default studentSlice.reducer;
