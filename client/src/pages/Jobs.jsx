import { useState, useEffect } from 'react';
import axios from 'axios';
import JobCard from '../components/JobCard';

const Jobs = () => {
    const [jobs, setJobs] = useState([]);
    const [filters, setFilters] = useState({ title: '', location: '', type: '', category: '' });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchJobs();
    }, []);

    useEffect(() => {
        const delayDebounceFn = setTimeout(() => {
            fetchJobs();
        }, 500);

        return () => clearTimeout(delayDebounceFn);
    }, [filters]);

    const fetchJobs = async () => {
        setLoading(true);
        try {
            const query = new URLSearchParams(filters).toString();
            const res = await axios.get(`/api/jobs?${query}`);
            setJobs(res.data);
        } catch (err) {
            console.error("Fetch Jobs Error:", err);
        } finally {
            setLoading(false);
        }
    };

    const handleFilterChange = (e) => {
        setFilters({ ...filters, [e.target.name]: e.target.value });
    };

    return (
        <div className="min-h-screen bg-transparent pt-32 pb-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header & Search */}
                <div className="mb-12">
                    <h1 className="text-4xl font-display font-extrabold text-gray-900 mb-4">Browse All Jobs</h1>
                    <p className="text-lg text-gray-500 mb-8">Find your next career move from our curated list of tech opportunities.</p>

                    <div className="bg-white p-4 rounded-3xl shadow-sm border border-gray-100 flex flex-col md:flex-row gap-4 items-center">
                        <div className="flex-1 relative w-full">
                            <input
                                name="title"
                                placeholder="Search by title..."
                                onChange={handleFilterChange}
                                className="w-full pl-4 pr-4 py-3 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-brand-500 text-gray-900"
                            />
                        </div>
                        <div className="flex-1 relative w-full">
                            <input
                                name="location"
                                placeholder="Location..."
                                onChange={handleFilterChange}
                                className="w-full pl-4 pr-4 py-3 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-brand-500 text-gray-900"
                            />
                        </div>
                        <select
                            name="type"
                            onChange={handleFilterChange}
                            className="w-full md:w-48 px-4 py-3 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-brand-500 text-gray-900 appearance-none cursor-pointer"
                        >
                            <option value="">All Types</option>
                            <option value="Full-time">Full-time</option>
                            <option value="Part-time">Part-time</option>
                            <option value="Remote">Remote</option>
                            <option value="Contract">Contract</option>
                        </select>
                        <select
                            name="category"
                            onChange={handleFilterChange}
                            className="w-full md:w-48 px-4 py-3 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-brand-500 text-gray-900 appearance-none cursor-pointer"
                        >
                            <option value="">All Categories</option>
                            <option value="Design">Design</option>
                            <option value="Development">Development</option>
                            <option value="Marketing">Marketing</option>
                            <option value="Product">Product</option>
                        </select>
                    </div>
                </div>

                {/* Content Grid */}
                {loading ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-pulse">
                        {[1, 2, 3, 4, 5, 6].map((i) => (
                            <div key={i} className="h-64 bg-gray-100 rounded-2xl"></div>
                        ))}
                    </div>
                ) : jobs.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {jobs.map((job, idx) => (
                            <div key={job._id} className="animate-fade-in" style={{ animationDelay: `${idx * 0.05}s` }}>
                                <JobCard job={job} />
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-24 bg-white/50 rounded-3xl border border-dashed border-gray-300">
                        <h3 className="text-lg font-medium text-gray-900">No jobs found</h3>
                        <p className="mt-1 text-gray-500">Try adjusting your filters.</p>
                        <button
                            onClick={() => setFilters({ title: '', location: '', type: '', category: '' })}
                            className="mt-6 text-brand-600 font-bold"
                        >
                            Clear Filters
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Jobs;
