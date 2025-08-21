import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./components/Login";
import TextAreaPage from "./components/textarea";

const App: React.FC = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/textarea" element={<TextAreaPage />} />
      </Routes>
    </Router>
  );
};

export default App;
