import { Link } from 'react-router-dom';

function Home() {
  const stats = [
    { label: 'Remote Jobs', value: '500+', icon: '💼' },
    { label: 'Companies', value: '200+', icon: '🏢' },
    { label: 'Categories', value: '20+', icon: '📂' },
  ];

  const categories = [
    { name: 'Software Development', icon: '💻' },
    { name: 'Design', icon: '🎨' },
    { name: 'Marketing', icon: '📣' },
    { name: 'Data Science', icon: '📊' },
    { name: 'DevOps', icon: '⚙️' },
    { name: 'Customer Service', icon: '🎧' },
  ];

  return (
    <div>
      {/* Hero */}
      <div className="text-center py-16 px-4">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-indigo-50 text-indigo-700 text-sm font-medium rounded-full mb-6 ring-1 ring-indigo-200">
          <span className="w-1.5 h-1.5 rounded-full bg-indigo-500"></span>
          500+ remote jobs updated daily
        </div>

        <h1 className="text-5xl font-bold text-slate-900 mb-5 leading-tight tracking-tight">
          Find your next<br />
          <span className="text-indigo-600">remote role</span>
        </h1>
        <p className="text-slate-500 text-lg mb-10 max-w-md mx-auto leading-relaxed">
          Browse hand-picked remote opportunities from companies that truly value flexible work.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-3">
          <Link
            to="/jobs"
            className="px-8 py-3 bg-indigo-600 text-white rounded-xl font-semibold hover:bg-indigo-700 transition-colors shadow-sm"
          >
            Browse Jobs
          </Link>
          <Link
            to="/post-job"
            className="px-8 py-3 border border-slate-300 text-slate-700 rounded-xl font-semibold hover:border-indigo-400 hover:text-indigo-600 hover:bg-indigo-50 transition-colors"
          >
            Post a Job
          </Link>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-16 max-w-2xl mx-auto">
        {stats.map(stat => (
          <div key={stat.label} className="bg-white rounded-xl p-5 text-center border border-slate-200 shadow-sm">
            <div className="text-2xl mb-1">{stat.icon}</div>
            <p className="text-2xl font-bold text-indigo-600">{stat.value}</p>
            <p className="text-slate-500 text-sm mt-1">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Categories */}
      <div className="mb-12">
        <h2 className="text-lg font-semibold text-slate-900 mb-4 text-center">Browse by category</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {categories.map(cat => (
            <Link
              key={cat.name}
              to={`/jobs?category=${encodeURIComponent(cat.name)}`}
              className="flex items-center gap-3 bg-white border border-slate-200 rounded-xl p-4 hover:border-indigo-300 hover:bg-indigo-50 transition-all group"
            >
              <span className="text-xl">{cat.icon}</span>
              <span className="text-sm font-medium text-slate-700 group-hover:text-indigo-700">
                {cat.name}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Home;
