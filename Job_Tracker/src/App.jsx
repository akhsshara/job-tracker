import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useEffect } from 'react';
import { useApplications } from './hooks/useApplications';

// Components
import Navbar from './components/Navbar';

// Pages
import Dashboard from './pages/Dashboard';
import Applications from './pages/Applications';
import ApplicationForm from './pages/ApplicationForm';
import Analytics from './pages/Analytics';

function App() {
  const { loadMockData } = useApplications();

  useEffect(() => {
    loadMockData(); // Ensure mock data loads if empty
  }, [loadMockData]);

  return (
    <Router>
      <div className="min-h-screen bg-[#0b1121] flex flex-col font-sans text-slate-300">
        <Navbar />
        <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8">
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/applications" element={<Applications />} />
            <Route path="/applications/new" element={<ApplicationForm />} />
            <Route path="/applications/:id" element={<ApplicationForm />} />
            <Route path="/analytics" element={<Analytics />} />
          </Routes>
        </main>
      </div>
      <ToastContainer position="bottom-right" theme="dark" toastClassName="bg-slate-800 text-slate-200 border border-slate-700 font-medium" />
    </Router>
  );
}

export default App;
