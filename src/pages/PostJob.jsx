import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';

const CATEGORIES = ['Software Development', 'Design', 'Marketing', 'Sales', 'Data', 'DevOps', 'Customer Service'];
const JOB_TYPES = ['Full-time', 'Part-time', 'Contract', 'Internship'];

function Field({ label, error, children, required }) {
  return (
    <div>
      <label className="block text-sm font-medium text-slate-700 mb-1.5">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      {children}
      {error && (
        <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
          <svg className="w-3.5 h-3.5 flex-shrink-0" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
          {error}
        </p>
      )}
    </div>
  );
}

const inputClass = (hasError) =>
  `w-full px-4 py-2.5 rounded-lg border text-sm transition-all focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent ${
    hasError
      ? 'border-red-300 bg-red-50'
      : 'border-slate-300 bg-white hover:border-slate-400'
  }`;

function PostJob() {
  const initialForm = {
    title: '', company_name: '', category: '',
    job_type: '', location: '', salary: '', description: '',
  };
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const validate = () => {
    const e = {};
    if (!form.title.trim()) e.title = 'Job title is required';
    if (!form.company_name.trim()) e.company_name = 'Company name is required';
    if (!form.category) e.category = 'Please select a category';
    if (!form.job_type) e.job_type = 'Please select a job type';
    if (!form.location.trim()) e.location = 'Location is required';
    if (!form.description.trim()) e.description = 'Description is required';
    return e;
  };

  const mutation = useMutation({
    mutationFn: (newJob) =>
      fetch('https://jsonplaceholder.typicode.com/posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newJob),
      }).then(res => res.json()),
    onSuccess: () => {
      setSubmitted(true);
      setForm(initialForm);
      setErrors({});
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    mutation.mutate(form);
  };

  if (submitted) {
    return (
      <div className="max-w-xl mx-auto text-center py-20">
        <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h2 className="text-2xl font-bold text-slate-900 mb-2">Job posted!</h2>
        <p className="text-slate-500 mb-6">Your listing has been submitted successfully.</p>
        <button
          onClick={() => setSubmitted(false)}
          className="px-6 py-2.5 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors"
        >
          Post another job
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">Post a Job</h1>
        <p className="text-slate-500 text-sm mt-1">Reach thousands of remote job seekers</p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white border border-slate-200 rounded-xl shadow-sm">
        {/* Section: Basic Info */}
        <div className="p-6 border-b border-slate-100">
          <h2 className="text-sm font-semibold text-slate-700 uppercase tracking-wide mb-5">Job Details</h2>
          <div className="space-y-5">
            <Field label="Job Title" error={errors.title} required>
              <input
                type="text"
                name="title"
                value={form.title}
                onChange={handleChange}
                placeholder="e.g. Senior React Developer"
                className={inputClass(errors.title)}
              />
            </Field>

            <Field label="Company Name" error={errors.company_name} required>
              <input
                type="text"
                name="company_name"
                value={form.company_name}
                onChange={handleChange}
                placeholder="e.g. Acme Inc."
                className={inputClass(errors.company_name)}
              />
            </Field>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <Field label="Category" error={errors.category} required>
                <select
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                  className={inputClass(errors.category)}
                >
                  <option value="">Select category</option>
                  {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </Field>

              <Field label="Job Type" error={errors.job_type} required>
                <select
                  name="job_type"
                  value={form.job_type}
                  onChange={handleChange}
                  className={inputClass(errors.job_type)}
                >
                  <option value="">Select type</option>
                  {JOB_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </Field>
            </div>
          </div>
        </div>

        {/* Section: Location & Pay */}
        <div className="p-6 border-b border-slate-100">
          <h2 className="text-sm font-semibold text-slate-700 uppercase tracking-wide mb-5">Location & Compensation</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <Field label="Location" error={errors.location} required>
              <input
                type="text"
                name="location"
                value={form.location}
                onChange={handleChange}
                placeholder="e.g. Remote, USA"
                className={inputClass(errors.location)}
              />
            </Field>

            <Field label="Salary" error={errors.salary}>
              <input
                type="text"
                name="salary"
                value={form.salary}
                onChange={handleChange}
                placeholder="e.g. $80k–$100k / year"
                className={inputClass(errors.salary)}
              />
            </Field>
          </div>
        </div>

        {/* Section: Description */}
        <div className="p-6">
          <h2 className="text-sm font-semibold text-slate-700 uppercase tracking-wide mb-5">Description</h2>
          <Field label="Job Description" error={errors.description} required>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              rows={6}
              placeholder="Describe the role, responsibilities, requirements…"
              className={inputClass(errors.description)}
            />
          </Field>

          <div className="flex items-center justify-between mt-6 pt-5 border-t border-slate-100">
            <p className="text-xs text-slate-400">Fields marked * are required</p>
            <button
              type="submit"
              disabled={mutation.isPending}
              className="inline-flex items-center gap-2 px-6 py-2.5 bg-indigo-600 text-white rounded-lg text-sm font-semibold hover:bg-indigo-700 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {mutation.isPending ? (
                <>
                  <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                  </svg>
                  Posting…
                </>
              ) : 'Post Job'}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}

export default PostJob;
