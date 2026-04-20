import { useApplications } from '../hooks/useApplications';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, Legend, ResponsiveContainer,
  PieChart, Pie, Cell
} from 'recharts';
import { motion } from 'framer-motion';
import { format, parseISO } from 'date-fns';

export default function Analytics() {
  const { applications } = useApplications();

  const statusCounts = applications.reduce((acc, curr) => {
    acc[curr.status] = (acc[curr.status] || 0) + 1;
    return acc;
  }, {});

  const pieData = Object.keys(statusCounts).map(key => ({
    name: key,
    value: statusCounts[key]
  }));

  const COLORS = {
    'Applied': '#22d3ee', // cyan-400
    'Interview': '#6366f1', // indigo-500
    'Offer': '#10b981', // emerald-500
    'Rejected': '#f43f5e' // rose-500
  };

  const monthlyCounts = applications.reduce((acc, curr) => {
    if(!curr.appliedDate) return acc;
    try {
      const monthYear = format(parseISO(curr.appliedDate), 'MMM yyyy');
      acc[monthYear] = (acc[monthYear] || 0) + 1;
    } catch(e) {}
    return acc;
  }, {});

  const barData = Object.keys(monthlyCounts).map(key => ({
    month: key,
    applications: monthlyCounts[key]
  })).sort((a, b) => new Date(a.month) - new Date(b.month));

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8 pb-10"
    >
      <div className="bg-slate-800/50 backdrop-blur-md p-6 sm:p-8 rounded-3xl shadow-xl border border-white/5">
        <h1 className="text-3xl font-black text-slate-100 tracking-tight">Data Analytics</h1>
        <p className="text-slate-400 mt-2 font-medium">Deep dive into your application metrics and conversion trends.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-slate-800/80 backdrop-blur-sm p-8 rounded-3xl shadow-lg border border-white/5 flex flex-col hover:border-white/10 transition-colors duration-300">
          <h2 className="text-2xl font-bold text-slate-100 mb-8 flex items-center"><span className="w-2 h-8 rounded bg-cyan-400 mr-3"></span> Status Distribution</h2>
          <div className="flex-1 min-h-[350px]">
            {pieData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={90}
                    outerRadius={130}
                    paddingAngle={5}
                    dataKey="value"
                    stroke="none"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[entry.name] || '#64748b'} />
                    ))}
                  </Pie>
                  <RechartsTooltip 
                    contentStyle={{ backgroundColor: '#1e293b', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.5)', color: '#f1f5f9' }}
                    itemStyle={{ color: '#f1f5f9', fontWeight: 'bold' }}
                  />
                  <Legend iconType="circle" wrapperStyle={{ paddingTop: '20px' }} />
                </PieChart>
              </ResponsiveContainer>
            ) : (
                <div className="flex h-full items-center justify-center text-slate-500 bg-slate-900/50 rounded-2xl border border-dashed border-white/10">
                  <span className="font-medium">No distribution data to display.</span>
                </div>
            )}
          </div>
        </div>

        <div className="bg-slate-800/80 backdrop-blur-sm p-8 rounded-3xl shadow-lg border border-white/5 flex flex-col hover:border-white/10 transition-colors duration-300">
          <h2 className="text-2xl font-bold text-slate-100 mb-8 flex items-center"><span className="w-2 h-8 rounded bg-indigo-400 mr-3"></span> Applications over Time</h2>
          <div className="flex-1 min-h-[350px]">
          {barData.length > 0 ? (
             <ResponsiveContainer width="100%" height="100%">
                <BarChart data={barData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 13, fontWeight: 500}} dy={15} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 13, fontWeight: 500}} dx={-10} />
                  <RechartsTooltip 
                     cursor={{fill: 'rgba(255,255,255,0.02)'}}
                     contentStyle={{ backgroundColor: '#1e293b', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.5)', color: '#f1f5f9' }}
                     itemStyle={{ color: '#22d3ee', fontWeight: 'bold' }}
                  />
                  <Bar dataKey="applications" fill="#818cf8" radius={[8, 8, 0, 0]} maxBarSize={50} />
                </BarChart>
             </ResponsiveContainer>
           ) : (
              <div className="flex h-full items-center justify-center text-slate-500 bg-slate-900/50 rounded-2xl border border-dashed border-white/10">
                <span className="font-medium">No timeline data to display.</span>
              </div>
           )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
