import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { AuthProvider, AuthContext } from './context/AuthContext';
import { useContext } from 'react';
import Register from './pages/Register';
import Login from './pages/Login';
import Home from './pages/Home';

const NavMenu = () => {
  const authContext = useContext(AuthContext);
  const location = useLocation();
  
  if (!authContext) return null;
  
  const { token, logoutUser } = authContext;

  return (
    <nav className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-gray-100 shadow-sm transition-all duration-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold text-xl group-hover:bg-indigo-700 transition-colors">
              S
            </div>
            <span className="text-xl font-extrabold text-gray-900 tracking-tight">
              SaaS<span className="text-indigo-600">Core</span>
            </span>
          </Link>

          <div className="flex items-center space-x-3">
            {token ? (
              <button 
                onClick={logoutUser} 
                className="text-sm font-medium text-gray-600 hover:text-red-600 hover:bg-red-50 px-4 py-2 rounded-lg transition-all duration-200"
              >
                Sign out
              </button>
            ) : (
              <>
                <Link 
                  to="/login" 
                  className={`text-sm font-medium px-4 py-2 rounded-lg transition-all duration-200 ${
                    location.pathname === '/login' 
                      ? 'text-indigo-600 bg-indigo-50' 
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                  }`}
                >
                  Log in
                </Link>
                <Link 
                  to="/register" 
                  className="text-sm font-medium text-white bg-gray-900 hover:bg-indigo-600 px-5 py-2.5 rounded-lg shadow-sm hover:shadow-md transition-all duration-300"
                >
                  Get Started
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-gray-50/50 text-gray-900 font-sans selection:bg-indigo-100 selection:text-indigo-900 flex flex-col">
          <NavMenu />
          <main className="flex-grow flex flex-col">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/register" element={<Register />} />
              <Route path="/login" element={<Login />} />
            </Routes>
          </main>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
