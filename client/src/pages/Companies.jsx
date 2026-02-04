import { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const Companies = () => {
    const [companies, setCompanies] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchCompanies = async () => {
            try {
                // In a real app, this would be a specific /api/companies endpoint
                // For now, we'll derive it from the jobs to make it feel "connected"
                const res = await axios.get('/api/jobs');
                const uniqueCompanies = Array.from(new Set(res.data.map(job => job.company)))
                    .map(name => {
                        const count = res.data.filter(j => j.company === name).length;
                        return { name, jobCount: count, location: res.data.find(j => j.company === name).location };
                    });
                setCompanies(uniqueCompanies);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchCompanies();
    }, []);

    const handleConnect = (companyName) => {
        alert(`Request sent to connect with ${companyName}! They will be notified.`);
    };

    return (
        <div className="min-h-screen bg-transparent">
            {/* Hero Section */}
            <div className="pt-32 pb-12 bg-white/30 backdrop-blur-sm">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-50 text-accent-600 text-xs font-bold mb-6 animate-fade-in">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-500"></span>
                        </span>
                        50+ Companies Hiring Now
                    </div>
                    <h1 className="text-4xl md:text-6xl font-display font-extrabold text-gray-900 mb-6 animate-slide-up">
                        Connect with the <br />
                        <span className="text-brand-600">World's Best Teams</span>
                    </h1>
                    <p className="text-lg text-gray-500 max-w-2xl mx-auto mb-10 animate-slide-up" style={{ animationDelay: '0.1s' }}>
                        Don't just apply. Build direct relationships with top-tier companies and startups actively seeking talent.
                    </p>

                    {/* New CTA Button for Employers */}
                    <div className="flex justify-center gap-4 animate-slide-up" style={{ animationDelay: '0.2s' }}>
                        <Link to="/register" className="bg-brand-600 text-white px-8 py-3.5 rounded-2xl font-bold hover:bg-brand-700 shadow-glow transition-all flex items-center gap-2">
                            Connect Your Company
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path></svg>
                        </Link>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                {loading ? (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 animate-pulse">
                        {[1, 2, 3].map(i => (
                            <div key={i} className="h-48 bg-gray-100 rounded-3xl"></div>
                        ))}
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {companies.map((company, idx) => (
                            <div
                                key={company.name}
                                className="group bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl hover:border-brand-100 transition-all duration-300 transform hover:-translate-y-2 animate-fade-in"
                                style={{ animationDelay: `${idx * 0.1}s` }}
                            >
                                <div className="flex items-center gap-4 mb-6">
                                    <div className="w-16 h-16 rounded-2xl bg-brand-50 flex items-center justify-center text-2xl font-bold text-brand-600 group-hover:bg-brand-600 group-hover:text-white transition-colors duration-300">
                                        {company.name.charAt(0)}
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-gray-900 group-hover:text-brand-600 transition-colors">{company.name}</h3>
                                        <p className="text-sm text-gray-500">{company.location}</p>
                                    </div>
                                </div>

                                <div className="space-y-4 pt-6 border-t border-gray-50">
                                    <div className="flex justify-between items-center">
                                        <span className="text-sm font-medium text-gray-400">{company.jobCount} open positions</span>
                                    </div>
                                    <div className="grid grid-cols-2 gap-3">
                                        <button
                                            onClick={() => handleConnect(company.name)}
                                            className="w-full bg-brand-50 text-brand-700 px-4 py-2.5 rounded-xl text-sm font-bold hover:bg-brand-600 hover:text-white transition-all active:scale-95"
                                        >
                                            Connect
                                        </button>
                                        <button className="w-full bg-gray-50 text-gray-600 px-4 py-2.5 rounded-xl text-sm font-bold hover:bg-gray-100 transition-all">
                                            View Jobs
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Companies;
