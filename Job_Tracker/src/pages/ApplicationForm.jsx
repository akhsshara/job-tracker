import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { useApplications } from '../hooks/useApplications';
import { generateId } from '../utils/helpers';
import { motion } from 'framer-motion';
import { toast } from 'react-toastify';
import { FaArrowLeft } from 'react-icons/fa';

const schema = yup.object().shape({
  company: yup.string().required('Company name is required'),
  role: yup.string().required('Job role is required'),
  location: yup.string().nullable(),
  salary: yup.number().transform((value) => (isNaN(value) ? undefined : value)).nullable(),
  platform: yup.string().nullable(),
  status: yup.string().oneOf(['Applied', 'Interview', 'Offer', 'Rejected']).required(),
  appliedDate: yup.date().required('Application date is required').typeError('Invalid date format'),
  interviewDate: yup.date().nullable().transform((curr, orig) => orig === '' ? null : curr),
  notes: yup.string().nullable(),
});

export default function ApplicationForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { applications, addApplication, updateApplication } = useApplications();
  
  const isEditing = Boolean(id);
  const existingJob = isEditing ? applications.find(a => a.id === id) : null;

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(schema),
    defaultValues: existingJob ? {
      ...existingJob,
      appliedDate: existingJob.appliedDate ? new Date(existingJob.appliedDate).toISOString().split('T')[0] : '',
      interviewDate: existingJob.interviewDate ? new Date(existingJob.interviewDate).toISOString().split('T')[0] : '',
    } : {
      status: 'Applied',
      appliedDate: new Date().toISOString().split('T')[0],
      bookmarked: false
    }
  });

  const onSubmit = (data) => {
    const appData = {
      ...data,
      appliedDate: data.appliedDate.toISOString(),
      interviewDate: data.interviewDate ? data.interviewDate.toISOString() : '',
    };

    if (isEditing) {
      updateApplication({ ...existingJob, ...appData });
      toast.success('Application updated successfully!');
    } else {
      addApplication({ ...appData, id: generateId(), bookmarked: false });
      toast.success('Application added successfully!');
    }
    navigate('/applications');
  };

  const inputClasses = "block w-full rounded-xl bg-slate-900 border border-white/10 text-slate-200 placeholder-slate-500 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 sm:text-sm px-4 py-3.5 outline-none transition-all duration-300 shadow-inner";
  const errorClasses = "block w-full rounded-xl bg-rose-500/5 border border-rose-500/50 text-slate-200 focus:border-rose-500 focus:ring-1 focus:ring-rose-500 sm:text-sm px-4 py-3.5 outline-none transition-all duration-300";

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-4xl mx-auto pb-10"
    >
      <div className="mb-6">
        <Link to="/applications" className="inline-flex items-center text-sm font-bold text-slate-500 hover:text-cyan-400 transition-colors">
          <FaArrowLeft className="mr-2" /> Back to Pipeline
        </Link>
      </div>

      <div className="bg-slate-800/80 backdrop-blur-md shadow-2xl rounded-3xl border border-white/5 overflow-hidden">
        <div className="px-8 py-10 border-b border-white/5 bg-slate-800">
          <h1 className="text-3xl font-black text-slate-100 tracking-tight">
            {isEditing ? 'Edit Application' : 'Add New Application'}
          </h1>
          <p className="mt-2 text-sm text-slate-400 font-medium">Log the details of your job application to track its progress.</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="p-8 space-y-8">
          <div className="grid grid-cols-1 gap-y-8 gap-x-8 sm:grid-cols-2">
            
            <div className="sm:col-span-1 border-l-2 border-cyan-500/30 pl-4 py-1">
              <label className="block text-sm font-semibold text-slate-300 mb-2">Company Name <span className="text-cyan-400">*</span></label>
              <input
                type="text"
                {...register('company')}
                className={errors.company ? errorClasses : inputClasses}
                placeholder="e.g. Acme Corp"
              />
              {errors.company && <p className="mt-2 text-sm text-rose-400 font-bold">{errors.company.message}</p>}
            </div>

            <div className="sm:col-span-1 border-l-2 border-indigo-500/30 pl-4 py-1">
              <label className="block text-sm font-semibold text-slate-300 mb-2">Job Role <span className="text-indigo-400">*</span></label>
              <input
                type="text"
                {...register('role')}
                className={errors.role ? errorClasses : inputClasses}
                placeholder="e.g. Frontend Engineer"
              />
              {errors.role && <p className="mt-2 text-sm text-rose-400 font-bold">{errors.role.message}</p>}
            </div>

            <div className="sm:col-span-1">
              <label className="block text-sm font-semibold text-slate-300 mb-2">Location</label>
              <input
                type="text"
                {...register('location')}
                className={inputClasses}
                placeholder="e.g. Remote, NY"
              />
            </div>

            <div className="sm:col-span-1">
              <label className="block text-sm font-semibold text-slate-300 mb-2">Salary (USD)</label>
              <input
                type="number"
                {...register('salary')}
                className={inputClasses}
                placeholder="e.g. 120000"
              />
            </div>

            <div className="sm:col-span-1">
              <label className="block text-sm font-semibold text-slate-300 mb-2">Platform</label>
              <input
                type="text"
                {...register('platform')}
                className={inputClasses}
                placeholder="e.g. LinkedIn, direct"
              />
            </div>

            <div className="sm:col-span-1">
              <label className="block text-sm font-semibold text-slate-300 mb-2">Current Status <span className="text-cyan-400">*</span></label>
              <select
                {...register('status')}
                className="block w-full rounded-xl bg-slate-900 border border-white/10 text-slate-200 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 sm:text-sm px-4 py-3.5 outline-none transition-all duration-300 shadow-inner font-bold appearance-none cursor-pointer"
              >
                <option value="Applied">Applied</option>
                <option value="Interview">Interviewing</option>
                <option value="Offer">Offer Received</option>
                <option value="Rejected">Rejected</option>
              </select>
            </div>

            <div className="sm:col-span-1 border-l-2 border-emerald-500/30 pl-4 py-1">
              <label className="block text-sm font-semibold text-slate-300 mb-2">Applied Date <span className="text-emerald-400">*</span></label>
              <input
                type="date"
                {...register('appliedDate')}
                className={errors.appliedDate ? errorClasses : inputClasses}
              />
              {errors.appliedDate && <p className="mt-2 text-sm text-rose-400 font-bold">{errors.appliedDate.message}</p>}
            </div>

            <div className="sm:col-span-1">
              <label className="block text-sm font-semibold text-slate-300 mb-2">Interview Date</label>
              <input
                type="date"
                {...register('interviewDate')}
                className={inputClasses}
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-sm font-semibold text-slate-300 mb-2">Notes & Additional Details</label>
              <textarea
                {...register('notes')}
                rows={5}
                className="block w-full rounded-xl bg-slate-900 border border-white/10 text-slate-200 placeholder-slate-500 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 sm:text-sm px-5 py-4 outline-none transition-all duration-300 shadow-inner resize-none"
                placeholder="Any special requirements, links to job description, or contacts..."
              />
            </div>
          </div>

          <div className="pt-8 mt-2 border-t border-white/5 flex justify-end space-x-4">
            <Link
              to="/applications"
              className="px-6 py-3 border border-white/10 shadow-sm text-sm font-bold rounded-xl text-slate-300 bg-slate-800 hover:bg-slate-700 hover:text-white transition-all duration-300"
            >
              Cancel
            </Link>
            <button
              type="submit"
              className="px-8 py-3 border border-transparent shadow-[0_0_15px_rgba(34,211,238,0.2)] text-sm font-bold rounded-xl text-slate-900 bg-gradient-to-r from-cyan-400 to-indigo-400 hover:from-cyan-300 hover:to-indigo-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-cyan-400 transition-all duration-300 hover:scale-105"
            >
              {isEditing ? 'Save Changes' : 'Publish Application'}
            </button>
          </div>
        </form>
      </div>
    </motion.div>
  );
}
