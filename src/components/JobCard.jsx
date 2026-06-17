import { Link } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';

function JobCard({ job }) {
  const { isLoggedIn, savedJobs, saveJob, removeJob } = useAuthStore();
  const isSaved = savedJobs.some(j => j.id === job.id);

  function handleSave(e) {
    e.preventDefault();
    if (isSaved) {
      removeJob(job.id);
    } else {
      saveJob(job);
    }
  }

  const typeColors = {
    'full_time': 'bg-emerald-50 text-emerald-700 ring-emerald-200',
    'part_time': 'bg-sky-50 text-sky-700 ring-sky-200',
    'contract': 'bg-amber-50 text-amber-700 ring-amber-200',
    'internship': 'bg-purple-50 text-purple-700 ring-purple-200',
  };
  const typeLabel = job.job_type?.replace('_', ' ');
  const typeClass = typeColors[job.job_type] || 'bg-slate-50 text-slate-600 ring-slate-200';

  return (
    <Link to={`/jobs/${job.id}`} className="block group">
      <div className="bg-white border border-slate-200 rounded-xl p-5 hover:border-indigo-300 hover:shadow-md transition-all duration-200">
        <div className="flex items-start justify-between gap-4">

          {/* Left */}
          <div className="flex items-start gap-4 flex-1 min-w-0">
            {/* Logo */}
            <div className="w-11 h-11 rounded-lg border border-slate-100 bg-slate-50 flex-shrink-0 overflow-hidden">
              {job.company_logo ? (
                <img
                  src={job.company_logo}
                  alt={job.company_name}
                  className="w-full h-full object-contain p-1"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.style.display = 'none';
                    e.target.parentNode.innerHTML = `<span class="w-full h-full flex items-center justify-center text-slate-400 text-sm font-bold">${job.company_name?.charAt(0) || '?'}</span>`;
                  }}
                />
              ) : (
                <span className="w-full h-full flex items-center justify-center text-slate-400 text-sm font-bold">
                  {job.company_name?.charAt(0) || '?'}
                </span>
              )}
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-slate-900 group-hover:text-indigo-600 transition-colors truncate">
                {job.title}
              </h3>
              <p className="text-sm text-slate-500 mt-0.5">{job.company_name}</p>

              <div className="flex flex-wrap gap-1.5 mt-3">
                <span className={`inline-flex items-center px-2.5 py-0.5 text-xs font-medium rounded-full ring-1 ring-inset capitalize ${typeClass}`}>
                  {typeLabel}
                </span>
                <span className="inline-flex items-center px-2.5 py-0.5 text-xs font-medium rounded-full bg-indigo-50 text-indigo-700 ring-1 ring-inset ring-indigo-200">
                  {job.category}
                </span>
                {job.candidate_required_location && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 text-xs font-medium rounded-full bg-slate-50 text-slate-600 ring-1 ring-inset ring-slate-200">
                    <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    {job.candidate_required_location}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Right */}
          <div className="flex flex-col items-end gap-3 flex-shrink-0">
            {isLoggedIn && (
              <button
                onClick={handleSave}
                title={isSaved ? 'Remove from saved' : 'Save job'}
                className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all ${
                  isSaved
                    ? 'bg-amber-50 text-amber-500 hover:bg-amber-100'
                    : 'bg-slate-50 text-slate-400 hover:bg-slate-100 hover:text-slate-600'
                }`}
              >
                {isSaved ? (
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M5 3a2 2 0 00-2 2v16l9-4 9 4V5a2 2 0 00-2-2H5z"/></svg>
                ) : (
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"/></svg>
                )}
              </button>
            )}
            <span className="text-xs text-slate-400">
              {new Date(job.publication_date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}

export default JobCard;
