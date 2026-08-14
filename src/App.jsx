import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import Signup from "./pages/SignUp";
import AuthorDashboard from "./Dashboard/AuthorDashboard";
import ReaderDashboard from "./Dashboard/ReaderDashboard";
import CreateArticle from "./pages/CreateArticle";

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-[#f5f5f5]">
        
        {/* Navbar */}
        <Navbar />

        {/* Routes */}
        <Routes>
          <Route path="/" element={<Navigate to="/login" />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Signup />} />
          <Route path="/author" element={<AuthorDashboard />} />
          <Route path="/reader" element={<ReaderDashboard/>} />
          <Route path="/create" element={<CreateArticle/>} />
        </Routes>
      </div>  

      
    </BrowserRouter>
  );
}