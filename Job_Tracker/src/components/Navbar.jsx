import { Link, useLocation } from 'react-router-dom';
import { FaHome, FaList, FaChartPie, FaPlus } from 'react-icons/fa';

export default function Navbar() {
  const location = useLocation();

  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: <FaHome /> },
    { name: 'Applications', path: '/applications', icon: <FaList /> },
    { name: 'Analytics', path: '/analytics', icon: <FaChartPie /> },
  ];

  return (
    <nav className="bg-[#0f172a]/80 backdrop-blur-md border-b border-white/5 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex">
            <div className="flex-shrink-0 flex items-center">
              <span className="font-extrabold text-2xl bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-indigo-400 tracking-tight">JobTracker</span>
            </div>
            <div className="hidden sm:-my-px sm:ml-8 sm:flex sm:space-x-8">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`inline-flex items-center px-1 pt-1 border-b-2 text-sm font-bold transition-all duration-300 ${
                    location.pathname === item.path
                      ? 'border-cyan-400 text-cyan-400'
                      : 'border-transparent text-slate-400 hover:border-slate-600 hover:text-slate-200'
                  }`}
                >
                  <span className={`mr-2 ${location.pathname === item.path ? 'text-cyan-400' : 'text-slate-500'}`}>{item.icon}</span>
                  {item.name}
                </Link>
              ))}
            </div>
          </div>
          <div className="flex items-center">
            <Link
              to="/applications/new"
              className="inline-flex items-center px-4 py-2 text-sm font-bold rounded-lg shadow-[0_0_15px_rgba(34,211,238,0.2)] text-slate-900 bg-gradient-to-r from-cyan-400 to-indigo-400 hover:from-cyan-300 hover:to-indigo-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-cyan-400 transition-all duration-300 scale-100 hover:scale-105"
            >
              <FaPlus className="mr-2 -ml-1 h-3.5 w-3.5" />
              New Application
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
