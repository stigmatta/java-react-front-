import { BrowserRouter, Routes, Route } from 'react-router';
import Login from "./Login.jsx";
import Register from "./Register.jsx";
import Home from "./Home.jsx";

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Login />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/home" element={<Home />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;

