import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/users/Home';
import Subjects from './pages/users/Subjects';
import Resources from './pages/users/Resources';
import MainNavbar from './components/MainNavbar'
import Login from './pages/Admin/Login';
import AdminDashboard from './pages/Admin/AdminDashboard';
import AdminRegister from './pages/Admin/AdminRegister';
import AddSubjectpage from './pages/Admin/AddSubjectPage';
import AddResource from './pages/Admin/AddResources';
function App() {
    return (
        <BrowserRouter>
            <MainNavbar></MainNavbar>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/subjects" element={<Subjects></Subjects>} />
                <Route path="/resources" element={<Resources></Resources>} />
                <Route path="/login" element={<Login></Login>} />
                <Route path="/admin" element={<AdminDashboard></AdminDashboard>} />
                <Route path="/register" element={<AdminRegister></AdminRegister>} />
                <Route path="/admin/subjects/add" element={<AddSubjectpage></AddSubjectpage>} />
                <Route path="/admin/resources/add" element={<AddResource></AddResource>} />

            </Routes>
        </BrowserRouter>
    );
}

export default App;