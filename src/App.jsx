import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import Home from "./pages/Home/Home";
import Education from "./pages/Education/Education";
import Monitoring from "./pages/Features/Monitoring";
import Faq from "./pages/Faq/Faq";
import { useEffect } from "react";
import Simulation from "./pages/Simulation/Simulation";

function App() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Router>
        <div className="min-h-[100dvh] bg-background text-white overflow-x-clip">
          <Routes>
            <Route path="/" element={<Home/>}/>
            <Route path="/Edukasi" element={<Education/>}/>
            <Route path="/Pantau" element={<Monitoring/>}/>
            <Route path="/Inovasi" element={<Simulation/>}/>
            <Route path="/Faq" element={<Faq/>}/>
          </Routes>
        </div>
      </Router>
    </>
  )
}

export default App;

