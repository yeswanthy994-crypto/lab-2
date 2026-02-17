// src/App.jsx
import React from "react";
import "./App.css";
import Header from "./components/Header";
import UserList from "./components/UserList";

// Example user data (could later move to a separate module)
const users = [
  { id: 1, name: "Yeswanth Yadav", email: "yeswanthy994@gmail.com" },
  { id: 2, name: "Yellaiah Yadav", email: "yeswanthy5424@gmail.com" },
];

const App = () => {
  return (
    <div className="app">
      <Header />
      <UserList users={users} />
    </div>
  );
};

export default App;