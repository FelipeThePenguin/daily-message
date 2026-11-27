import { Routes, Route } from "react-router";
import HomePage from "./components/HomePage/HomePage";
import "./App.css";
import EditPage from "./components/EditPage/EditPage";

function App() {
  return (
    <Routes>
     <Route index element={<HomePage />} />
     <Route path="edit" element={<EditPage />} />
    </Routes>
  );
}

export default App;
