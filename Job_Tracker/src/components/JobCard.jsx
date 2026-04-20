import { Link } from 'react-router-dom';
import { FaEdit, FaTrash, FaBookmark, FaRegBookmark } from 'react-icons/fa';
import { formatDate } from '../utils/helpers';
import { useApplications } from '../hooks/useApplications';
import { motion } from 'framer-motion';

export default function JobCard({ job }) {
  const { deleteApplication, toggleBookmark } = useApplications();
  
  const statusColors = {
    'Applied': 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
    'Interview': 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20',
    'Offer': 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    'Rejected': 'bg-rose-500/10 text-rose-400 border-rose-500/20',
  };

  const domain = job.company.toLowerCase().replace(/\s+/g, '') + '.com';
  const logoUrl = `https://logo.clearbit.com/${domain}`;

  return (
    <motion.div 
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
      whileHover={{ y: -4, shadow: "0 10px 25px -5px rgba(0, 0, 0, 0.5), 0 8px 10px -6px rgba(0, 0, 0, 0.3)" }}
      className="bg-slate-800/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/5 p-5 transition-all duration-300 flex flex-col justify-between group"
    >
      <div>
        <div className="flex justify-between items-start mb-5">
          <div className="flex items-center space-x-4">
            <div className="w-14 h-14 bg-slate-900 rounded-xl border border-white/10 p-1 flex items-center justify-center shrink-0 shadow-inner group-hover:border-cyan-500/30 transition duration-300">
              <img 
                src={logoUrl} 
                alt={`${job.company} logo`} 
                onError={(e) => { e.target.onerror = null; e.target.src = 'https://ui-avatars.com/api/?name=' + encodeURIComponent(job.company) + '&background=0f172a&color=22d3ee' }}
                className="w-full h-full object-contain rounded-lg"
              />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-100 leading-tight group-hover:text-cyan-400 transition-colors drop-shadow-sm">{job.role}</h3>
              <p className="text-sm font-medium text-slate-400 mt-1">{job.company}</p>
            </div>
          </div>
          <button 
            onClick={() => toggleBookmark(job.id)}
            className="text-slate-500 hover:text-cyan-400 transition-colors focus:outline-none p-1 -mr-1 -mt-1"
          >
            {job.bookmarked ? <FaBookmark className="text-cyan-400 text-xl drop-shadow-[0_0_8px_rgba(34,211,238,0.5)]" /> : <FaRegBookmark className="text-xl hover:scale-110 transform transition" />}
          </button>
        </div>

        <div className="mb-6 flex space-x-2">
          <span className={`inline-flex items-center px-3 py-1 rounded-md text-xs font-bold border ${statusColors[job.status] || 'bg-slate-800 text-slate-300 border-slate-700'}`}>
            {job.status}
          </span>
          {job.platform && (
            <span className="inline-flex items-center px-3 py-1 rounded-md text-xs font-bold bg-slate-900/50 text-slate-400 border border-white/5">
              {job.platform}
            </span>
          )}
        </div>

        <div className="space-y-3.5 text-sm mb-6 pb-6 border-b border-white/5">
          <div className="flex items-center justify-between">
            <span className="flex items-center text-slate-500 font-medium">📍 Location</span>
            <span className="font-semibold text-slate-300">{job.location || 'Not specified'}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="flex items-center text-slate-500 font-medium">💰 Salary</span>
            <span className="font-semibold text-emerald-400">{job.salary ? `$${Number(job.salary).toLocaleString()}` : 'Not specified'}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="flex items-center text-slate-500 font-medium">📅 Applied</span>
            <span className="font-semibold text-slate-300">{formatDate(job.appliedDate)}</span>
          </div>
        </div>
      </div>

      <div className="flex gap-3">
        <Link 
          to={`/applications/${job.id}`}
          className="flex-1 flex items-center justify-center space-x-2 py-2 px-4 rounded-xl text-sm font-bold text-slate-300 bg-slate-900/50 hover:bg-slate-700 hover:text-cyan-400 border border-white/5 hover:border-cyan-500/30 transition-all duration-300"
        >
          <FaEdit />
          <span>Edit</span>
        </Link>
        <button 
          onClick={() => {
            if (window.confirm('Delete this application?')) {
              deleteApplication(job.id)
            }
          }}
          className="flex-1 flex items-center justify-center space-x-2 py-2 px-4 rounded-xl text-sm font-bold text-rose-400 bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/20 hover:border-rose-500/40 transition-all duration-300"
        >
          <FaTrash />
          <span>Delete</span>
        </button>
      </div>
    </motion.div>
  );
}
