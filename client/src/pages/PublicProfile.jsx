import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';

const PublicProfile = () => {
    const { id } = useParams();
    const [profile, setProfile] = useState(null);
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const res = await axios.get(`/api/auth/profile/${id}`);
                setProfile(res.data);

                // If it's an employer, fetch their jobs
                if (res.data.role === 'employer') {
                    const jobsRes = await axios.get('/api/jobs');
                    const employerJobs = jobsRes.data.filter(j => j.employer === id);
                    setJobs(employerJobs);
                }
            } catch (err) {
                console.error('Error fetching profile:', err);
                setError(err.response?.data?.msg || 'Profile not found');
            } finally {
                setLoading(false);
            }
        };
        fetchProfile();
    }, [id]);

    if (loading) return (
        <div className="min-h-screen pt-32 flex justify-center items-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-600"></div>
        </div>
    );

    if (error) return (
        <div className="min-h-screen pt-32 text-center">
            <h2 className="text-2xl font-bold text-gray-900">{error}</h2>
            <Link to="/" className="mt-4 text-brand-600 inline-block">Back to Home</Link>
        </div>
    );

    if (!profile) return null;

    return (
        <div className="min-h-screen bg-gray-50/50 pt-32 pb-20">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-gray-100">
                    <div className="flex flex-col md:flex-row items-center gap-8 mb-10 pb-10 border-b border-gray-100">
                        <div className="w-32 h-32 rounded-3xl bg-brand-50 flex items-center justify-center text-5xl font-bold text-brand-600 shadow-inner">
                            {profile.name.charAt(0)}
                        </div>
                        <div className="text-center md:text-left">
                            <h1 className="text-4xl font-display font-extrabold text-gray-900">{profile.name}</h1>
                            <p className="text-xl text-gray-500 font-medium mt-1">{profile.role === 'employer' ? profile.profile?.companyName || 'Employer' : 'Professional Candidate'}</p>
                            <div className="flex flex-wrap justify-center md:justify-start items-center gap-4 mt-4">
                                {profile.profile?.location && (
                                    <span className="flex items-center gap-1.5 text-gray-500">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                                        {profile.profile.location}
                                    </span>
                                )}
                                {profile.profile?.website && (
                                    <a href={profile.profile.website} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-brand-600 hover:underline">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path></svg>
                                        Website
                                    </a>
                                )}
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                        <div className="md:col-span-2 space-y-10">
                            <div>
                                <h3 className="text-xl font-bold text-gray-900 mb-4">About</h3>
                                <p className="text-gray-600 leading-relaxed">
                                    {profile.profile?.bio || `No bio available for this ${profile.role}.`}
                                </p>
                            </div>

                            {profile.role === 'seeker' && profile.profile?.skills?.length > 0 && (
                                <div>
                                    <h3 className="text-xl font-bold text-gray-900 mb-4">Skills & Expertise</h3>
                                    <div className="flex flex-wrap gap-2">
                                        {profile.profile.skills.map((skill, index) => (
                                            <span key={index} className="px-4 py-2 bg-gray-50 text-gray-700 rounded-xl border border-gray-100 font-medium">
                                                {skill}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {profile.role === 'employer' && (
                                <div>
                                    <h3 className="text-xl font-bold text-gray-900 mb-6">Open Positions</h3>
                                    {jobs.length > 0 ? (
                                        <div className="space-y-4">
                                            {jobs.map(job => (
                                                <Link key={job._id} to={`/jobs/${job._id}`} className="block p-6 bg-gray-50 rounded-2xl border border-gray-100 hover:border-brand-200 hover:shadow-sm transition-all group">
                                                    <div className="flex justify-between items-center">
                                                        <div>
                                                            <h4 className="font-bold text-gray-900 group-hover:text-brand-600 transition-colors">{job.title}</h4>
                                                            <p className="text-sm text-gray-500 mt-1">{job.location} • {job.type}</p>
                                                        </div>
                                                        <svg className="w-5 h-5 text-gray-300 group-hover:text-brand-600 transition-colors transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
                                                    </div>
                                                </Link>
                                            ))}
                                        </div>
                                    ) : (
                                        <p className="text-gray-500 italic">No open positions at the moment.</p>
                                    )}
                                </div>
                            )}
                        </div>

                        <div className="space-y-8">
                            <div className="bg-brand-600 rounded-3xl p-8 text-white">
                                <h4 className="font-bold text-lg mb-2">Connect</h4>
                                <p className="text-brand-100 text-sm mb-6">Interested in {profile.role === 'employer' ? 'working here' : 'hiring this professional'}?</p>
                                <button className="w-full bg-white text-brand-600 py-3 rounded-2xl font-bold hover:bg-brand-50 transition-colors shadow-lg">
                                    Contact {profile.name.split(' ')[0]}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PublicProfile;
