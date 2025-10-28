import React from "react";
import UsersList from "./components/UsersList";
import "./styles/main.css";

function App() {
  return (
    <div className="App">
      <h1>Список користувачів</h1>
      <UsersList />
    </div>
  );
}

export default App;
