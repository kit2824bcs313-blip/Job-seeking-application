import { useContext, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import AuthContext from '../context/AuthContext';

const JobCard = ({ job, isEmployer, onDelete, onEdit }) => {
    const { user } = useContext(AuthContext);

    const [copied, setCopied] = useState(false);

    const handleApply = async () => {
        try {
            await axios.post(`/api/applications/${job._id}`, {}, {
                headers: { 'x-auth-token': localStorage.getItem('token') }
            });
            alert('Applied Successfully!');
        } catch (err) {
            alert(err.response?.data?.msg || 'Error applying');
        }
    };

    const handleShare = async (e) => {
        e.preventDefault();
        e.stopPropagation();
        try {
            const url = `${window.location.origin}/jobs/${job._id}`;
            await navigator.clipboard.writeText(url);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch (err) {
            console.error('Failed to copy link:', err);
        }
    };

    return (
        <div className="group relative bg-white rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 border border-gray-100 hover:border-brand-100 hover:shadow-glow/20">
            <Link to={`/jobs/${job._id}`} className="absolute inset-0 z-0"></Link>
            {/* Top Row: Icon + Meta */}
            <div className="flex justify-between items-start mb-4">
                <div className="w-12 h-12 rounded-xl bg-gray-50 flex items-center justify-center text-lg font-bold text-gray-400 group-hover:bg-brand-50 group-hover:text-brand-600 transition-colors">
                    {job.company.charAt(0)}
                </div>
                <div className="flex items-center gap-2">
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-gray-50 text-gray-600 border border-gray-100">
                        {job.type}
                    </span>
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-brand-50 text-brand-600 border border-brand-100">
                        {job.category}
                    </span>
                    {isEmployer ? (
                        <div className="flex gap-1 relative z-10">
                            <button onClick={handleShare} className={`transition-colors p-1 ${copied ? 'text-green-500' : 'text-gray-400 hover:text-brand-600'}`}>
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"></path></svg>
                            </button>
                            <button onClick={(e) => { e.preventDefault(); e.stopPropagation(); onEdit(job) }} className="text-gray-400 hover:text-brand-600 transition-colors p-1">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path></svg>
                            </button>
                            <button onClick={(e) => { e.preventDefault(); e.stopPropagation(); onDelete(job._id) }} className="text-gray-400 hover:text-red-500 transition-colors p-1">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                            </button>
                        </div>
                    ) : (
                        <button onClick={handleShare} className={`relative z-10 transition-colors p-1 ${copied ? 'text-green-500' : 'text-gray-400 hover:text-brand-600'}`}>
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"></path></svg>
                        </button>
                    )}
                </div>
            </div>

            {/* Content */}
            <div className="mb-6">
                <h3 className="text-lg font-bold text-gray-900 mb-1 group-hover:text-brand-600 transition-colors line-clamp-1">{job.title}</h3>
                <p className="text-sm text-gray-500 font-medium">{job.company}</p>
            </div>

            {/* Footer: Tags + Action */}
            <div className="flex items-center justify-between pt-4 border-t border-gray-50">
                <div className="flex flex-col gap-1">
                    <span className="text-xs text-gray-400 font-medium">Salary</span>
                    <span className="text-sm font-semibold text-gray-900">{job.salary}</span>
                </div>

                {(user && user.role === 'seeker') ? (
                    <button onClick={(e) => { e.preventDefault(); handleApply(); }} className="text-sm font-bold text-brand-600 bg-brand-50 px-4 py-2 rounded-lg opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300 hover:bg-brand-600 hover:text-white relative z-10">
                        Apply
                    </button>
                ) : (
                    <div className="text-sm text-gray-400 flex items-center gap-1">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                        {job.location}
                    </div>
                )}
            </div>
        </div>
    );
};

export default JobCard;
