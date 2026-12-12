import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Home from './pages/Landingpage/Home';
import Homepage from './pages/Homepage/Homepage';

import Login from './pages/Login/Login'
import './App.css';

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/homepage" element={<Homepage />} />

            </Routes>
        </BrowserRouter>
    );
}

export default App;