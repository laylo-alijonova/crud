// // src/components/Home.jsx
// import React from "react";
// import { useSelector } from "react-redux";

// export default function Banner() {
//   const students = useSelector((state) => state.students.students);

//   return (
//     <div className="content">
//       <h2>Home</h2>
//       <div className="card">
//         <h3>Latest Students</h3>
//         {students.length === 0 ? (
//           <p>No students yet</p>
//         ) : (
//           students.slice(-5).reverse().map((s) => (
//             <div key={s.id} className="student-row">
//               <div className="avatar small"></div>
//               <div>
//                 <b>{s.name}</b>
//                 <p>{s.email} • {s.phone}</p>
//               </div>
//             </div>
//           ))
//         )}
//       </div>
//     </div>
//   );
// }
