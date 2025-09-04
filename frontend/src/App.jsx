import React from "react";
import { Routes, Route } from "react-router-dom";
import Chatbot from "./pages/Chatbot";
import AddFamily from "./pages/AddFamily";

function App() {
  return (
    <Routes>
      {/* Main Chatbot page */}
      <Route path="/" element={<Chatbot />} />

      {/* Add Family page */}
      <Route path="/add-family" element={<AddFamily />} />
    </Routes>
  );
}

export default App;
