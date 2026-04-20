import { useState, useMemo } from 'react';
import { useApplications } from '../hooks/useApplications';
import { useDebounce } from '../hooks/useDebounce';
import JobCard from '../components/JobCard';
import { FaSearch, FaFilter } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';

export default function Applications() {
  const { applications } = useApplications();
  const [searchTerm, setSearchTerm] = useState('');
  const debouncedSearch = useDebounce(searchTerm, 500);
  
  const [activeTab, setActiveTab] = useState('All');
  const [sortOption, setSortOption] = useState('date-desc');

  const tabs = ['All', 'Applied', 'Interview', 'Offer', 'Rejected', 'Bookmarked'];

  const filteredAndSortedApplications = useMemo(() => {
    let result = [...applications];

    if (activeTab === 'Bookmarked') {
      result = result.filter(app => app.bookmarked);
    } else if (activeTab !== 'All') {
      result = result.filter(app => app.status === activeTab);
    }

    if (debouncedSearch) {
      const lowerSearch = debouncedSearch.toLowerCase();
      result = result.filter(
        app => 
          app.company.toLowerCase().includes(lowerSearch) || 
          app.role.toLowerCase().includes(lowerSearch)
      );
    }

    result.sort((a, b) => {
      switch (sortOption) {
        case 'date-desc':
          return new Date(b.appliedDate) - new Date(a.appliedDate);
        case 'date-asc':
          return new Date(a.appliedDate) - new Date(b.appliedDate);
        case 'salary-desc':
          return (b.salary || 0) - (a.salary || 0);
        case 'name-asc':
          return a.company.localeCompare(b.company);
        default:
          return 0;
      }
    });

    return result;
  }, [applications, activeTab, debouncedSearch, sortOption]);

  return (
    <div className="space-y-6 pb-10">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center space-y-4 md:space-y-0">
        <div>
          <h1 className="text-3xl font-black text-slate-100 tracking-tight">Applications Database</h1>
          <p className="text-slate-400 mt-1 font-medium">Manage and track your job applications here.</p>
        </div>
      </div>

      <div className="bg-slate-800/80 backdrop-blur-sm p-5 rounded-2xl shadow-lg border border-white/5 flex flex-col md:flex-row gap-5 items-center justify-between">
        {/* Search */}
        <div className="relative w-full md:w-96">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <FaSearch className="text-cyan-400" />
          </div>
          <input
            type="text"
            placeholder="Search by company or role..."
            className="pl-11 w-full rounded-xl border border-white/10 bg-slate-900/80 text-slate-200 placeholder-slate-500 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 sm:text-sm py-3 outline-none transition-all duration-300"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Sort */}
        <div className="flex items-center space-x-3 w-full md:w-auto bg-slate-900/80 rounded-xl px-4 py-1.5 border border-white/10 focus-within:border-cyan-500 transition-all duration-300">
          <FaFilter className="text-cyan-400" />
          <select
            className="w-full md:w-auto bg-transparent text-slate-200 sm:text-sm py-2 outline-none font-medium appearance-none min-w-[140px] cursor-pointer"
            value={sortOption}
            onChange={(e) => setSortOption(e.target.value)}
          >
            <option value="date-desc" className="bg-slate-800 text-slate-200">Newest First</option>
            <option value="date-asc" className="bg-slate-800 text-slate-200">Oldest First</option>
            <option value="salary-desc" className="bg-slate-800 text-slate-200">Highest Salary</option>
            <option value="name-asc" className="bg-slate-800 text-slate-200">Company (A-Z)</option>
          </select>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-white/10">
        <nav className="-mb-px flex space-x-8 overflow-x-auto pb-1 no-scrollbar" aria-label="Tabs">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`
                whitespace-nowrap py-4 px-1 border-b-2 font-bold text-sm transition-all duration-300
                ${activeTab === tab
                  ? 'border-cyan-400 text-cyan-400'
                  : 'border-transparent text-slate-500 hover:text-slate-300 hover:border-slate-600'
                }
              `}
            >
              {tab}
              <span className={`ml-3 py-1 px-3 rounded-md text-xs font-black transition-colors ${activeTab === tab ? 'bg-cyan-500/10 text-cyan-400' : 'bg-slate-800 text-slate-400'}`}>
                {tab === 'Bookmarked' 
                  ? applications.filter(a => a.bookmarked).length 
                  : tab === 'All' 
                    ? applications.length 
                    : applications.filter(a => a.status === tab).length}
              </span>
            </button>
          ))}
        </nav>
      </div>

      {/* Grid */}
      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-4">
        <AnimatePresence>
          {filteredAndSortedApplications.length > 0 ? (
            filteredAndSortedApplications.map((app) => (
              <JobCard key={app.id} job={app} />
            ))
          ) : (
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              className="col-span-full py-24 text-center bg-slate-800/50 backdrop-blur-sm rounded-3xl border border-dashed border-white/10 shadow-lg"
            >
              <div className="text-slate-600 text-6xl mb-6 flex justify-center">🛸</div>
              <p className="text-slate-200 font-bold text-xl">No applications found.</p>
              <p className="text-slate-500 font-medium mt-2">Adjust your search or add a new job to the pipeline.</p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
