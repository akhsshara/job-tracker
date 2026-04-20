import { useApplications } from '../hooks/useApplications';
import { Link } from 'react-router-dom';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { motion } from 'framer-motion';
import { FaBriefcase, FaCalendarCheck, FaTrophy, FaTimesCircle, FaChartLine } from 'react-icons/fa';

export default function Dashboard() {
  const { applications } = useApplications();

  const stats = {
    total: applications.length,
    interviewing: applications.filter(a => a.status === 'Interview').length,
    offers: applications.filter(a => a.status === 'Offer').length,
    rejected: applications.filter(a => a.status === 'Rejected').length,
  };

  const chartData = [
    { name: 'Applied', value: applications.filter(a => a.status === 'Applied').length },
    { name: 'Interview', value: stats.interviewing },
    { name: 'Offer', value: stats.offers },
    { name: 'Rejected', value: stats.rejected },
  ].filter(item => item.value > 0);

  const COLORS = ['#22d3ee', '#6366f1', '#10b981', '#f43f5e']; // cyan, indigo, emerald, rose

  const statCards = [
    { title: 'Total Jobs', value: stats.total, icon: <FaBriefcase className="text-white drop-shadow-md" />, bg: 'bg-gradient-to-br from-cyan-400 to-blue-500 shadow-[0_0_15px_rgba(34,211,238,0.3)]' },
    { title: 'Interviews', value: stats.interviewing, icon: <FaCalendarCheck className="text-white drop-shadow-md" />, bg: 'bg-gradient-to-br from-indigo-400 to-violet-500 shadow-[0_0_15px_rgba(99,102,241,0.3)]' },
    { title: 'Offers', value: stats.offers, icon: <FaTrophy className="text-white drop-shadow-md" />, bg: 'bg-gradient-to-br from-emerald-400 to-teal-500 shadow-[0_0_15px_rgba(16,185,129,0.3)]' },
    { title: 'Rejected', value: stats.rejected, icon: <FaTimesCircle className="text-white drop-shadow-md" />, bg: 'bg-gradient-to-br from-rose-400 to-red-500 shadow-[0_0_15px_rgba(244,63,94,0.3)]' },
  ];

  const recentJobs = [...applications].sort((a,b) => new Date(b.appliedDate) - new Date(a.appliedDate)).slice(0, 5);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="space-y-8 pb-10"
    >
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center bg-slate-800/50 backdrop-blur-md p-6 sm:p-8 rounded-3xl shadow-xl border border-white/5">
        <div>
          <h1 className="text-3xl font-black text-slate-100 tracking-tight">Dashboard Overview</h1>
          <p className="text-slate-400 mt-2 font-medium">Track your job search progress and analytics.</p>
        </div>
        <Link 
          to="/applications/new"
          className="mt-4 md:mt-0 inline-flex items-center px-6 py-3 border border-transparent text-sm font-bold rounded-xl shadow-[0_0_15px_rgba(34,211,238,0.2)] text-slate-900 bg-gradient-to-r from-cyan-400 to-indigo-400 hover:from-cyan-300 hover:to-indigo-300 transition-all duration-300 hover:scale-105"
        >
          + Add New Application
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((card, index) => (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            key={card.title} 
            className="bg-slate-800/80 backdrop-blur-sm p-6 rounded-3xl shadow-lg border border-white/5 flex items-center space-x-5 hover:-translate-y-1 hover:shadow-xl hover:border-white/10 transition-all duration-300 group"
          >
            <div className={`p-4 rounded-2xl ${card.bg} transform group-hover:scale-110 transition duration-300`}>
              <div className="text-2xl">{card.icon}</div>
            </div>
            <div>
              <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">{card.title}</p>
              <p className="text-3xl font-black text-slate-100 drop-shadow-sm mt-1">{card.value}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="col-span-1 bg-slate-800/80 backdrop-blur-sm p-6 sm:p-8 rounded-3xl shadow-lg border border-white/5 flex flex-col">
          <div className="flex items-center space-x-3 mb-6">
            <div className="p-2 bg-slate-900 rounded-lg border border-white/5">
                <FaChartLine className="text-cyan-400 text-xl" />
            </div>
            <h2 className="text-xl font-bold text-slate-100">Pipeline Status</h2>
          </div>
          {chartData.length > 0 ? (
            <div className="flex-1 min-h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={chartData}
                    cx="50%"
                    cy="50%"
                    innerRadius={70}
                    outerRadius={95}
                    paddingAngle={5}
                    dataKey="value"
                    stroke="none"
                  >
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1e293b', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.5)', color: '#f1f5f9' }}
                    itemStyle={{ color: '#f1f5f9' }}
                  />
                  <Legend iconType="circle" wrapperStyle={{ paddingTop: '20px' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <div className="flex flex-1 items-center justify-center text-slate-500 bg-slate-900/50 rounded-2xl border border-dashed border-white/10">
              <span className="font-medium text-sm">No analytics available yet.</span>
            </div>
          )}
        </div>

        <div className="col-span-1 lg:col-span-2 bg-slate-800/80 backdrop-blur-sm p-6 sm:p-8 rounded-3xl shadow-lg border border-white/5">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-slate-100">Recent Applications</h2>
            <Link to="/applications" className="text-sm px-4 py-2 bg-slate-900 text-cyan-400 rounded-lg hover:bg-slate-700 transition font-bold border border-white/5">View all</Link>
          </div>
          
          {recentJobs.length > 0 ? (
             <div className="overflow-x-auto -mx-6 sm:mx-0">
              <table className="min-w-full divide-y divide-white/5">
                <thead className="bg-slate-900/50">
                  <tr>
                    <th className="px-6 py-4 text-left text-xs font-bold text-slate-400 uppercase tracking-wider rounded-tl-xl">Company & Role</th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-slate-400 uppercase tracking-wider">Status</th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-slate-400 uppercase tracking-wider rounded-tr-xl">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {recentJobs.map((job) => (
                    <tr key={job.id} className="hover:bg-slate-700/30 transition duration-200">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center space-x-4">
                          <div className="h-10 w-10 rounded-xl border border-white/10 bg-slate-900 shadow-inner flex-shrink-0 flex items-center justify-center p-1">
                            <img src={`https://logo.clearbit.com/${job.company.toLowerCase().replace(/\s+/g, '')}.com`} alt={job.company} onError={(e) => {e.target.onerror=null; e.target.src='https://ui-avatars.com/api/?name='+encodeURIComponent(job.company)+'&background=0f172a&color=22d3ee'}} className="w-full h-full object-contain rounded-lg"/>
                          </div>
                          <div>
                            <div className="text-sm font-bold text-slate-100">{job.role}</div>
                            <div className="text-sm font-medium text-slate-400">{job.company}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                         <span className={`px-3 py-1 inline-flex text-xs leading-5 font-bold rounded-md border ${
                           job.status === 'Applied' ? 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20' :
                           job.status === 'Interview' ? 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20' :
                           job.status === 'Offer' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' :
                           'bg-rose-500/10 text-rose-400 border-rose-500/20'
                         }`}>
                          {job.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-400">
                        {new Date(job.appliedDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
             </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-48 bg-slate-900/50 rounded-2xl border border-dashed border-white/10">
              <span className="text-slate-500 font-medium text-sm mb-3">No applications added yet.</span>
              <Link to="/applications/new" className="text-cyan-400 text-sm font-bold hover:underline">Create your first application</Link>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
