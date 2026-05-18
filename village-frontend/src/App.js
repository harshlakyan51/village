import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Households from "./pages/Household";
import Members from "./pages/member";
import Complaints from "./pages/Complaints";

function App() {
    return (
        <BrowserRouter>
            <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/households" element={<Households/>} />
          <Route path="/members" element={<Members/>} />
          <Route path="/complaints" element={<Complaints/>}/>
            </Routes>
        </BrowserRouter>
    );
}

export default App;