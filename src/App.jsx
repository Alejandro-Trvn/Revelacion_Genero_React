import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import EventConfigPage from "./ui/pages/EventConfigPage";
import SurpriseRevealPage from "./ui/pages/SurpriseRevealPage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/evento" replace />} />
        <Route path="/evento" element={<EventConfigPage />} />
        <Route path="/caja" element={<SurpriseRevealPage />} />
      </Routes>
    </BrowserRouter>
  );
}
