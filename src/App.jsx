import React, { useState } from "react";
import { Provider } from "react-redux";
import store from "./redux/store";
import Students from './components/students/Students.';
import Payment from './components/payment/Payment';
import "./App.css";
// import Banner from './components/banner/Banner';
import Sidebar from './components/sidebar/Sidebar';


export default function App() {
  const [active, setActive] = useState("home");

  return (
    <Provider store={store}>
      <div className="app-container">
        <Sidebar active={active} setActive={setActive} />

        <main className="main">
          {/* {active === "home" && <Banner />} */}
          {active === "students" && <Students />}
          {active === "payment" && <Payment />}
        </main>
      </div>
    </Provider>
  );
}

