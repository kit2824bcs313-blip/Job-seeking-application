import { useState, useEffect, useContext } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import AuthContext from '../context/AuthContext';

const JobDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useContext(AuthContext);
    const [job, setJob] = useState(null);
    const [loading, setLoading] = useState(true);
    const [applying, setApplying] = useState(false);
    const [copied, setCopied] = useState(false);
    const [guestInfo, setGuestInfo] = useState({ name: '', email: '' });
    const [showGuestForm, setShowGuestForm] = useState(false);

    useEffect(() => {
        const fetchJob = async () => {
            try {
                // In a real app, this would be /api/jobs/:id
                // For now we'll fetch all and find it since we don't have a single-job endpoint documented in jobRoutes.js
                // WAIT, let me check jobRoutes.js again
                const res = await axios.get('/api/jobs');
                const foundJob = res.data.find(j => j._id === id);
                if (foundJob) {
                    setJob(foundJob);
                } else {
                    console.error("Job not found");
                }
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchJob();
    }, [id]);

    const handleShare = async () => {
        try {
            await navigator.clipboard.writeText(window.location.href);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch (err) {
            console.error('Failed to copy link:', err);
        }
    };

    const handleApply = async (e) => {
        if (e) e.preventDefault();

        if (!user && !showGuestForm) {
            setShowGuestForm(true);
            return;
        }

        setApplying(true);
        try {
            const config = {};
            const token = localStorage.getItem('token');
            if (token) {
                config.headers = { 'x-auth-token': token };
            }

            const payload = user ? {} : { name: guestInfo.name, email: guestInfo.email };

            await axios.post(`/api/applications/${id}`, payload, config);
            alert('Applied Successfully!');
            if (!user) {
                setShowGuestForm(false);
                setGuestInfo({ name: '', email: '' });
            }
        } catch (err) {
            alert(err.response?.data?.msg || 'Error applying');
        } finally {
            setApplying(false);
        }
    };

    if (loading) return (
        <div className="min-h-screen pt-32 flex justify-center items-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-600"></div>
        </div>
    );

    if (!job) return (
        <div className="min-h-screen pt-32 text-center">
            <h2 className="text-2xl font-bold text-gray-900">Job Not Found</h2>
            <Link to="/jobs" className="mt-4 text-brand-600 inline-block">Back to Jobs</Link>
        </div>
    );

    return (
        <div className="min-h-screen bg-gray-50/50 pt-32 pb-20">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <Link to="/jobs" className="flex items-center gap-2 text-gray-500 hover:text-brand-600 transition-colors mb-8 group">
                    <svg className="w-5 h-5 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg>
                    Back to all jobs
                </Link>

                <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-gray-100">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10 pb-10 border-b border-gray-100">
                        <div className="flex items-center gap-6">
                            <div className="w-20 h-20 rounded-2xl bg-brand-50 flex items-center justify-center text-3xl font-bold text-brand-600">
                                {job.company.charAt(0)}
                            </div>
                            <div>
                                <h1 className="text-3xl font-display font-extrabold text-gray-900">{job.title}</h1>
                                <div className="flex flex-wrap items-center gap-4 mt-2">
                                    <span className="text-lg font-medium text-gray-600">{job.company}</span>
                                    <span className="w-1.5 h-1.5 rounded-full bg-gray-300"></span>
                                    <span className="text-gray-500 flex items-center gap-1.5">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                                        {job.location}
                                    </span>
                                </div>
                            </div>
                        </div>
                        <div className="flex items-center gap-4">
                            <button className="p-3 rounded-2xl bg-gray-50 text-gray-400 hover:text-brand-600 transition-colors border border-gray-100">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path></svg>
                            </button>
                            <button
                                onClick={handleApply}
                                disabled={applying || (user && user.role === 'employer')}
                                className={`px-8 py-3.5 rounded-2xl font-bold transition-all shadow-glow ${user && user.role === 'employer'
                                    ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                                    : 'bg-brand-600 text-white hover:bg-brand-700 active:scale-95'
                                    }`}
                            >
                                {applying ? 'Applying...' : (user ? 'Apply Now' : 'Quick Apply')}
                            </button>
                        </div>
                    </div>

                    {showGuestForm && !user && (
                        <div className="mb-10 p-8 bg-brand-50 rounded-3xl border border-brand-100 animate-fade-in">
                            <h3 className="text-xl font-bold text-gray-900 mb-4">Quick Application</h3>
                            <p className="text-gray-600 mb-6">No account needed! Just tell us who you are.</p>
                            <form onSubmit={handleApply} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <input
                                    type="text"
                                    placeholder="Your Name"
                                    required
                                    value={guestInfo.name}
                                    onChange={(e) => setGuestInfo({ ...guestInfo, name: e.target.value })}
                                    className="px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-brand-500 outline-none"
                                />
                                <input
                                    type="email"
                                    placeholder="Your Email"
                                    required
                                    value={guestInfo.email}
                                    onChange={(e) => setGuestInfo({ ...guestInfo, email: e.target.value })}
                                    className="px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-brand-500 outline-none"
                                />
                                <button
                                    type="submit"
                                    disabled={applying}
                                    className="md:col-span-2 bg-brand-600 text-white py-3 rounded-xl font-bold hover:bg-brand-700 transition-colors"
                                >
                                    {applying ? 'Submitting...' : 'Submit Application'}
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setShowGuestForm(false)}
                                    className="md:col-span-2 text-gray-500 text-sm hover:underline"
                                >
                                    Cancel
                                </button>
                            </form>
                        </div>
                    )}

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                        <div className="md:col-span-2 space-y-10">
                            <div>
                                <h3 className="text-xl font-bold text-gray-900 mb-4">Job Description</h3>
                                <div className="text-gray-600 leading-relaxed space-y-4">
                                    <p>{job.description}</p>
                                    <p>As a {job.title} at {job.company}, you will be part of a dynamic team focused on innovation and excellence. We value creativity, problem-solving, and a passion for technology.</p>
                                </div>
                            </div>

                            <div>
                                <h3 className="text-xl font-bold text-gray-900 mb-4">What We're Looking For</h3>
                                <ul className="list-disc list-inside text-gray-600 space-y-3 pl-2">
                                    <li>Proven experience in {job.category || 'this field'}</li>
                                    <li>Strong communication and collaboration skills</li>
                                    <li>Ability to work in a fast-paced environment</li>
                                    <li>Passionate about learning new technologies</li>
                                </ul>
                            </div>
                        </div>

                        <div className="space-y-8">
                            <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100">
                                <h4 className="font-bold text-gray-900 mb-4">Details</h4>
                                <div className="space-y-4">
                                    <div className="flex justify-between items-center text-sm">
                                        <span className="text-gray-500">Role Type</span>
                                        <span className="font-semibold text-gray-900">{job.type}</span>
                                    </div>
                                    <div className="flex justify-between items-center text-sm">
                                        <span className="text-gray-500">Salary</span>
                                        <span className="font-semibold text-brand-600">{job.salary}</span>
                                    </div>
                                    <div className="flex justify-between items-center text-sm">
                                        <span className="text-gray-500">Category</span>
                                        <span className="font-semibold text-gray-900">{job.category}</span>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-brand-600 rounded-2xl p-6 text-white text-center">
                                <h4 className="font-bold mb-2">Sharable Link</h4>
                                <p className="text-brand-100 text-sm mb-4">Anyone with this link can apply without an account.</p>
                                <button
                                    onClick={handleShare}
                                    className={`w-full py-2.5 rounded-xl font-bold text-sm transition-all ${copied ? 'bg-green-500 text-white' : 'bg-white text-brand-600 hover:bg-brand-50'}`}
                                >
                                    {copied ? 'Copied!' : 'Copy Link'}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default JobDetail;
