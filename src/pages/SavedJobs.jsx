import { Link } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';

const SavedJobs = () => {
  const { savedJobs, removeJob } = useAuthStore();

  if (savedJobs.length === 0) {
    return (
      <div className="text-center py-20">
        <div className="w-16 h-16 bg-amber-50 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
          </svg>
        </div>
        <h2 className="text-xl font-semibold text-slate-800 mb-2">No saved jobs yet</h2>
        <p className="text-slate-500 text-sm mb-6">
          Bookmark jobs while browsing to find them here later.
        </p>
        <Link
          to="/jobs"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors"
        >
          Browse Jobs
        </Link>
      </div>
    );
  }

  return (
    <div>
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">Saved Jobs</h1>
        <p className="text-slate-500 text-sm mt-0.5">
          {savedJobs.length} {savedJobs.length === 1 ? 'job' : 'jobs'} saved
        </p>
      </div>

      <div className="space-y-3">
        {savedJobs.map((job) => (
          <div
            key={job.id}
            className="bg-white rounded-xl border border-slate-200 p-5 flex items-center gap-5 hover:border-indigo-200 transition-colors"
          >
            {/* Logo */}
            <div className="w-12 h-12 rounded-lg border border-slate-100 bg-slate-50 flex-shrink-0 overflow-hidden">
              {job.company_logo ? (
                <img
                  src={job.company_logo}
                  alt={job.company_name}
                  className="w-full h-full object-contain p-1"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.style.display = 'none';
                    e.target.parentNode.innerHTML = `<span class="w-full h-full flex items-center justify-center text-slate-400 font-bold text-sm">${job.company_name?.charAt(0) || '?'}</span>`;
                  }}
                />
              ) : (
                <span className="w-full h-full flex items-center justify-center text-slate-400 font-bold">
                  {job.company_name?.charAt(0) || '?'}
                </span>
              )}
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
              <h2 className="font-semibold text-slate-900 truncate">{job.title}</h2>
              <p className="text-sm text-slate-500 mt-0.5">{job.company_name}</p>
              <span className="inline-flex items-center mt-2 px-2.5 py-0.5 text-xs font-medium rounded-full bg-indigo-50 text-indigo-700 ring-1 ring-inset ring-indigo-200">
                {job.category}
              </span>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2 flex-shrink-0">
              <button
                onClick={() => removeJob(job.id)}
                className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
                title="Remove from saved"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
              <Link
                to={`/jobs/${job.id}`}
                className="px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 transition-colors"
              >
                View
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SavedJobs;
