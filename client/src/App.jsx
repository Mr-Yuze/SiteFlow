import './App.css'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from './pages/register'
import Wdashboard from './worker/workerdashboard'
import Workerlayout from './worker/workerlayout'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<Register />} />
        <Route path="/worker" element={<Workerlayout/>}>
          <Route path="/worker/dashboard" element={<Wdashboard />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
