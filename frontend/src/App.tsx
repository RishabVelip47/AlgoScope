import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import SortingStudio from "./pages/SortingStudio";
import AlgoQuest from "./pages/AlgoQuest";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/algoquest" replace />} />
        <Route path="/algoquest" element={<AlgoQuest />} />
        <Route path="/algoscope" element={<SortingStudio />} />
        <Route path="*" element={<Navigate to="/algoquest" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;