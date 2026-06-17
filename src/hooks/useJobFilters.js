// src/hooks/useJobFilters.js
import { useState, useMemo } from 'react';

export function useJobFilters(jobs = []) {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');

  const filtered = useMemo(() => {
    return jobs.filter(job => {
      const matchesSearch =
        job.title.toLowerCase().includes(search.toLowerCase()) ||
        job.company_name.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        !category || job.category.toLowerCase().includes(category.toLowerCase());

      return matchesSearch && matchesCategory;
    });
  }, [jobs, search, category]);

  return {
    search,
    setSearch,
    category,
    setCategory,
    filtered,
  };
}