import { BrowserRouter, Routes, Route } from "react-router-dom";

import LandingPage from "./components/LandingPage";
import Books from "./components/Books";

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen">

        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/books" element={<Books />} />
        </Routes>

      </div>
    </BrowserRouter>
  );
}

export default App;