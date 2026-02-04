import { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import JobCard from '../components/JobCard';

const Home = () => {
    const [jobs, setJobs] = useState([]);
    const [filters, setFilters] = useState({ title: '', location: '', type: '' });

    const [loading, setLoading] = useState(false);

    // Initial fetch
    useEffect(() => {
        fetchJobs();
    }, []);

    // Real-time search with debounce
    useEffect(() => {
        const delayDebounceFn = setTimeout(() => {
            fetchJobs();
        }, 500); // Wait 500ms after last change

        return () => clearTimeout(delayDebounceFn);
    }, [filters]);

    const fetchJobs = async () => {
        setLoading(true);
        try {
            const query = new URLSearchParams(filters).toString();
            const res = await axios.get(`/api/jobs?${query}`);
            setJobs(res.data);
        } catch (err) {
            console.error("Search Error:", err);
        } finally {
            setLoading(false);
        }
    };

    const handleFilterChange = (e) => {
        setFilters({ ...filters, [e.target.name]: e.target.value });
    };

    return (
        <div className="min-h-screen bg-transparent">
            {/* Hero Section */}
            <div className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-brand-200/30 rounded-full blur-3xl -z-10 opacity-50 mix-blend-multiply filter"></div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
                    <span className="inline-block py-1 px-3 rounded-full bg-brand-50 border border-brand-100 text-brand-600 text-xs font-semibold tracking-wide uppercase mb-6 animate-fade-in">
                        #1 Job Platform for Designers & Devs
                    </span>
                    <h1 className="text-5xl md:text-7xl font-display font-extrabold text-gray-900 tracking-tight mb-8 animate-slide-up leading-tight">
                        Discover Your <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-600 to-accent-500 relative">
                            Next Great Opportunity
                            <svg className="absolute w-full h-3 -bottom-1 left-0 text-accent-500 opacity-30" viewBox="0 0 100 10" preserveAspectRatio="none">
                                <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="8" fill="none" />
                            </svg>
                        </span>
                    </h1>
                    <p className="text-xl text-gray-500 max-w-2xl mx-auto mb-12 animate-slide-up" style={{ animationDelay: '0.1s' }}>
                        Connect with top-tier companies and startups. We curate the best jobs in tech, design, and marketing.
                    </p>

                    {/* Search Bar - Premium Glass */}
                    <div className="bg-white/70 backdrop-blur-lg p-3 rounded-3xl shadow-glass border border-white/50 max-w-5xl mx-auto flex flex-col md:flex-row gap-2 animate-slide-up" style={{ animationDelay: '0.2s' }}>
                        <div className="flex-1 relative group">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                <svg className="h-5 w-5 text-gray-400 group-focus-within:text-brand-500 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                            </div>
                            <input name="title" placeholder="Job title, keywords..." onChange={handleFilterChange} className="w-full pl-11 pr-4 py-3.5 bg-transparent border-none rounded-2xl focus:ring-0 text-gray-900 placeholder-gray-400" />
                        </div>
                        <div className="w-px bg-gray-200 hidden md:block"></div>
                        <div className="flex-[0.7] relative group">
                            <select name="category" onChange={handleFilterChange} className="w-full pl-4 pr-10 py-3.5 bg-transparent border-none rounded-2xl focus:ring-0 text-gray-900 appearance-none cursor-pointer">
                                <option value="">All Categories</option>
                                <option value="Design">Design</option>
                                <option value="Development">Development</option>
                                <option value="Marketing">Marketing</option>
                                <option value="Sales">Sales</option>
                                <option value="Product">Product</option>
                                <option value="Other">Other</option>
                            </select>
                            <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                                <svg className="h-4 w-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                            </div>
                        </div>
                        <div className="w-px bg-gray-200 hidden md:block"></div>
                        <div className="flex-1 relative group">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                <svg className="h-5 w-5 text-gray-400 group-focus-within:text-brand-500 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                            </div>
                            <input name="location" placeholder="City, country..." onChange={handleFilterChange} className="w-full pl-11 pr-4 py-3.5 bg-transparent border-none rounded-2xl focus:ring-0 text-gray-900 placeholder-gray-400" />
                        </div>
                        <button onClick={fetchJobs} className="bg-brand-600 text-white px-8 py-3.5 rounded-2xl font-bold hover:bg-brand-700 hover:shadow-glow transition-all duration-300 transform hover:scale-[1.02] active:scale-95">
                            Search
                        </button>
                    </div>

                    <div className="mt-12 flex justify-center gap-8 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
                        {/* Placeholder Company Logos */}
                        <div className="text-sm font-semibold text-gray-400">Trusted by modern teams</div>
                    </div>
                </div>
            </div>

            {/* Job Listings with "Masonry-ish" Grid */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                <div className="flex justify-between items-end mb-10">
                    <div>
                        <h2 className="text-3xl font-bold text-gray-900">Recommended Jobs</h2>
                        <p className="text-gray-500 mt-2">Based on your activity and trends</p>
                    </div>
                    <Link to="/jobs" className="text-brand-600 font-semibold hover:text-brand-700 flex items-center gap-1 group">
                        View all <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
                    </Link>
                </div>

                {loading ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-pulse">
                        {[1, 2, 3, 4, 5, 6].map((i) => (
                            <div key={i} className="h-64 bg-gray-100 rounded-2xl"></div>
                        ))}
                    </div>
                ) : jobs.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {jobs.map((job, idx) => (
                            <div className="animate-fade-in" style={{ animationDelay: `${idx * 0.1}s` }} key={job._id}>
                                <JobCard job={job} />
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-24 bg-white/50 rounded-3xl border border-dashed border-gray-300">
                        <div className="bg-gray-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-400">
                            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
                        </div>
                        <h3 className="text-lg font-medium text-gray-900">No jobs found matching your criteria</h3>
                        <p className="mt-1 text-gray-500">Try broadening your search or clearing filters.</p>
                        <button
                            onClick={() => setFilters({ title: '', location: '', type: '' })}
                            className="mt-6 text-brand-600 font-bold hover:text-brand-700"
                        >
                            Clear all filters
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Home;
