import { Routes, Route } from "react-router-dom";
import Recipes from "./pages/Recipes";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Recipes />} />
    </Routes>
  );
}
