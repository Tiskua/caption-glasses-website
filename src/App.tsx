import { useEffect } from "react";
import { BrowserRouter, Route, Routes } from "react-router";
// import "./App.css";
import Footer from "./components/Footer/Footer";
import NavBar from "./components/Navbar/Navbar";
import Events from "./pages/Events";
import Home from "./pages/Home";
import Project from "./pages/Project";
import Team from "./pages/Team";

function App() {
  useEffect(() => {}, []);

  return (
    <BrowserRouter>
      {/* Persistent Navigation Bar */}
      <NavBar />

      {/* Page Views */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Events" element={<Events />} />
        <Route path="/Project" element={<Project />} />
        <Route path="/Team" element={<Team />} />

        <Route path="*" element={<h1>404: Page Not Found</h1>} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;
