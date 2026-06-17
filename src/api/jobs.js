// src/api/jobs.js
const BASE_URL = 'https://remotive.com/api/remote-jobs';

export async function fetchJobs({ search = '', category = '' } = {}) {
  const params = new URLSearchParams();
  if (search) params.append('search', search);
  if (category) params.append('category', category);

  const res = await fetch(`${BASE_URL}?${params}`);
  if (!res.ok) throw new Error('Failed to fetch jobs');

  const data = await res.json();
  return data.jobs; // API returns { jobs: [...] }
}

export async function fetchJobById(id) {
  // Remotive doesn't have single job endpoint
  // so we fetch all and find by id
  const res = await fetch(BASE_URL);
  if (!res.ok) throw new Error('Failed to fetch job');

  const data = await res.json();
  const job = data.jobs.find(j => j.id === Number(id));
  if (!job) throw new Error('Job not found');
  return job;
}