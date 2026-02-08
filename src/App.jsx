import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import DepartmentDetail from './pages/DepartmentDetail';
import Admin from './pages/Admin';
import './App.css'; // Keep existing styles if any, though I'm using Tailwind classes mostly

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
        {/* Navigation simple pour dev/test */}
        <nav className="bg-white shadow-sm border-b border-gray-200">
          <div className="container mx-auto px-4 h-16 flex items-center justify-between">
            <a href="/" className="font-bold text-xl text-indigo-600">Multimedia</a>
            <div className="space-x-4">
              <a href="/" className="text-gray-600 hover:text-indigo-600">Accueil</a>
              <a href="/admin" className="text-gray-600 hover:text-indigo-600">Admin</a>
            </div>
          </div>
        </nav>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/department/:id" element={<DepartmentDetail />} />
          <Route path="/admin" element={<Admin />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
