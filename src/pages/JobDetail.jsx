import { useParams, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { fetchJobById } from '../api/jobs';
import { useAuthStore } from '../store/authStore';

function JobDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isLoggedIn, savedJobs, saveJob, removeJob } = useAuthStore();
  const isSaved = savedJobs.some(j => j.id === Number(id));

  const { data: job, isLoading, isError, error } = useQuery({
    queryKey: ['job', id],
    queryFn: () => fetchJobById(id),
    enabled: !!id,
  });

  function handleSave() {
    isSaved ? removeJob(Number(id)) : saveJob(job);
  }

  if (isLoading) {
    return (
      <div className="max-w-3xl mx-auto animate-pulse space-y-4">
        <div className="h-4 bg-slate-200 rounded w-24 mb-6" />
        <div className="bg-white border border-slate-200 rounded-xl p-6">
          <div className="flex gap-4">
            <div className="w-16 h-16 bg-slate-200 rounded-lg" />
            <div className="flex-1 space-y-2">
              <div className="h-5 bg-slate-200 rounded w-1/2" />
              <div className="h-4 bg-slate-200 rounded w-1/3" />
            </div>
          </div>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
          {[...Array(8)].map((_, i) => (
            <div key={i} className={`h-3 bg-slate-200 rounded ${i % 3 === 2 ? 'w-2/3' : 'w-full'}`} />
          ))}
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="text-center py-20">
        <p className="text-slate-500 mb-4">{error.message}</p>
        <button
          onClick={() => navigate(-1)}
          className="text-indigo-600 hover:underline text-sm font-medium"
        >
          ← Go Back
        </button>
      </div>
    );
  }

  const typeColors = {
    'full_time': 'bg-emerald-50 text-emerald-700 ring-emerald-200',
    'part_time': 'bg-sky-50 text-sky-700 ring-sky-200',
    'contract': 'bg-amber-50 text-amber-700 ring-amber-200',
    'internship': 'bg-purple-50 text-purple-700 ring-purple-200',
  };
  const typeClass = typeColors[job.job_type] || 'bg-slate-50 text-slate-600 ring-slate-200';

  return (
    <div className="max-w-3xl mx-auto">

      {/* Back */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-1.5 text-sm text-slate-500 hover:text-indigo-600 mb-6 transition-colors"
      >
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
        Back to Jobs
      </button>

      {/* Header Card */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 mb-4">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-4">
            {/* Logo */}
            <div className="w-16 h-16 rounded-xl border border-slate-100 bg-slate-50 flex-shrink-0 overflow-hidden p-1">
              {job.company_logo ? (
                <img
                  src={job.company_logo}
                  alt={job.company_name}
                  className="w-full h-full object-contain"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.style.display = 'none';
                  }}
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-indigo-100 rounded-lg">
                  <span className="text-indigo-600 font-bold text-lg">
                    {job.company_name?.charAt(0)}
                  </span>
                </div>
              )}
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900">{job.title}</h1>
              <p className="text-slate-500 mt-0.5">{job.company_name}</p>
            </div>
          </div>

          {/* Save */}
          {isLoggedIn && (
            <button
              onClick={handleSave}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium border transition-all flex-shrink-0 ${
                isSaved
                  ? 'bg-amber-50 text-amber-700 border-amber-200 hover:bg-amber-100'
                  : 'bg-white text-slate-600 border-slate-200 hover:border-indigo-300 hover:text-indigo-600 hover:bg-indigo-50'
              }`}
            >
              {isSaved ? (
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M5 3a2 2 0 00-2 2v16l9-4 9 4V5a2 2 0 00-2-2H5z"/></svg>
              ) : (
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"/></svg>
              )}
              {isSaved ? 'Saved' : 'Save Job'}
            </button>
          )}
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mt-5">
          <span className={`inline-flex items-center px-2.5 py-0.5 text-xs font-medium rounded-full ring-1 ring-inset capitalize ${typeClass}`}>
            {job.job_type?.replace('_', ' ')}
          </span>
          <span className="inline-flex items-center px-2.5 py-0.5 text-xs font-medium rounded-full bg-indigo-50 text-indigo-700 ring-1 ring-inset ring-indigo-200">
            {job.category}
          </span>
          {job.candidate_required_location && (
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 text-xs font-medium rounded-full bg-slate-50 text-slate-600 ring-1 ring-inset ring-slate-200">
              <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
              {job.candidate_required_location}
            </span>
          )}
          {job.salary && (
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 text-xs font-medium rounded-full bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-200">
              <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              {job.salary}
            </span>
          )}
        </div>

        {/* Apply CTA */}
        <div className="mt-6 pt-5 border-t border-slate-100 flex items-center justify-between">
          <p className="text-xs text-slate-400">
            Posted {new Date(job.publication_date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
          <a
            href={job.url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-indigo-600 text-white rounded-lg text-sm font-semibold hover:bg-indigo-700 transition-colors"
          >
            Apply Now
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </a>
        </div>
      </div>

      {/* Description */}
      <div className="bg-white border border-slate-200 rounded-xl p-6">
        <h2 className="text-base font-semibold text-slate-900 mb-4">Job Description</h2>
        <div
          className="prose prose-sm prose-slate max-w-none text-slate-600 leading-relaxed"
          dangerouslySetInnerHTML={{ __html: job.description }}
        />
      </div>
    </div>
  );
}

export default JobDetail;
