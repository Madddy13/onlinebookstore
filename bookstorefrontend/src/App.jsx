import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import LandingPage from "./components/LandingPage";
import Books from "./components/Books";

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen">

        <Navbar />

        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/books" element={<Books />} />
        </Routes>

      </div>
    </BrowserRouter>
  );
}

export default App;