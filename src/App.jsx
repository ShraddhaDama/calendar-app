import React from "react";
import Calendar from "./components/Calendar";
import "./styles/calendar.css";

function App() {
  return (
    <div className="app-container">
      <h1 className="app-title">📆 Smart Calendar</h1>
      <Calendar />
      <footer className="app-footer">
        Designed with ❤️ by Shraddha Dama
      </footer>
    </div>
  );
}

export default App;
