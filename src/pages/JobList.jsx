import { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { fetchJobs } from '../api/jobs';
import { useJobFilters } from '../hooks/useJobFilters';
import JobCard from '../components/JobCard';
import SearchBar from '../components/SearchBar';

function SkeletonCard() {
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-5 animate-pulse">
      <div className="flex items-start gap-4">
        <div className="w-11 h-11 bg-slate-200 rounded-lg flex-shrink-0" />
        <div className="flex-1 space-y-2">
          <div className="h-4 bg-slate-200 rounded w-2/3" />
          <div className="h-3 bg-slate-200 rounded w-1/3" />
          <div className="flex gap-2 mt-3">
            <div className="h-5 bg-slate-200 rounded-full w-20" />
            <div className="h-5 bg-slate-200 rounded-full w-24" />
          </div>
        </div>
      </div>
    </div>
  );
}

function JobList() {
  const { data: jobs, isLoading, isError, error } = useQuery({
    queryKey: ['jobs'],
    queryFn: fetchJobs,
  });

  const [searchParams] = useSearchParams();
  const { search, setSearch, category, setCategory, filtered } = useJobFilters(jobs);

  // Sync ?category= URL param into filter on first load
  useEffect(() => {
    const urlCategory = searchParams.get('category');
    if (urlCategory) setCategory(urlCategory);
  }, []);

  if (isLoading) {
    return (
      <div>
        <div className="mb-6">
          <div className="h-8 bg-slate-200 rounded w-40 mb-2 animate-pulse" />
          <div className="h-4 bg-slate-200 rounded w-24 animate-pulse" />
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-4 mb-6 animate-pulse h-14" />
        <div className="space-y-3">
          {[...Array(5)].map((_, i) => <SkeletonCard key={i} />)}
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="text-center py-20">
        <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <h3 className="text-lg font-semibold text-slate-800 mb-1">Failed to load jobs</h3>
        <p className="text-slate-500 text-sm">{error.message}</p>
      </div>
    );
  }

  return (
    <div>
      {/* Header */}
      <div className="mb-6 flex items-baseline justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Remote Jobs</h1>
          <p className="text-slate-500 text-sm mt-0.5">
            {filtered.length} {filtered.length === 1 ? 'job' : 'jobs'} available
          </p>
        </div>
      </div>

      {/* Search + Filter */}
      <SearchBar
        search={search}
        onSearch={setSearch}
        category={category}
        onCategory={setCategory}
      />

      {/* Job List */}
      {filtered.length > 0 ? (
        <div className="space-y-3">
          {filtered.map(job => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-white rounded-xl border border-slate-200">
          <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-slate-800 mb-1">No jobs found</h3>
          <p className="text-slate-500 text-sm mb-4">Try adjusting your search or filters</p>
          <button
            onClick={() => { setSearch(''); setCategory(''); }}
            className="text-sm text-indigo-600 font-medium hover:underline"
          >
            Clear all filters
          </button>
        </div>
      )}
    </div>
  );
}

export default JobList;
