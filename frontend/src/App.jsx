import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Subjects from './pages/Subjects';
import Resources from './pages/Resources';
import MainNavbar from './components/MainNavbar'
import Login from './pages/Login';
function App() {
    return (
        <BrowserRouter>
            <MainNavbar></MainNavbar>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/subjects" element={<Subjects></Subjects>} />
                <Route path="/resources" element={<Resources></Resources>} />
                <Route path="/login" element={<Login></Login>} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;