import Navbar from './components/Navbar';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Home from './pages/Home';
import Subjects from './pages/Subjects';
import Resources from './pages/Resources';
import Login from './pages/Login';
import AdminDashboard from './pages/AdminDashboard';

function App() {
    return (
        <BrowserRouter>
            <Navbar />

            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/subjects" element={<Subjects />} />
                <Route path="/resources" element={<Resources />} />
                <Route path="/login" element={<Login />} />
                <Route
                    path="/admin/dashboard"
                    element={<AdminDashboard />}
                />
            </Routes>
        </BrowserRouter>
    );
}

export default App;