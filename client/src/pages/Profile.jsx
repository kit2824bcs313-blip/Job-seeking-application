import { useState, useContext, useEffect } from 'react';
import axios from 'axios';
import AuthContext from '../context/AuthContext';

const Profile = () => {
    const { user, setUser } = useContext(AuthContext);
    const [profileData, setProfileData] = useState({
        name: '',
        bio: '',
        skills: '',
        companyName: '',
        location: '',
        website: ''
    });
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState({ type: '', text: '' });
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        if (user) {
            setProfileData({
                name: user.name || '',
                bio: user.profile?.bio || '',
                skills: (user.profile?.skills || []).join(', '),
                companyName: user.profile?.companyName || '',
                location: user.profile?.location || '',
                website: user.profile?.website || ''
            });
        }
    }, [user]);

    const handleChange = (e) => {
        setProfileData({ ...profileData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage({ type: '', text: '' });
        try {
            const formattedData = {
                ...profileData,
                skills: profileData.skills.split(',').map(s => s.trim()).filter(s => s !== '')
            };
            const res = await axios.put('/api/auth/profile', formattedData, {
                headers: { 'x-auth-token': localStorage.getItem('token') }
            });
            setUser(res.data);
            setMessage({ type: 'success', text: 'Profile updated successfully!' });
        } catch (err) {
            setMessage({ type: 'error', text: err.response?.data?.msg || 'Error updating profile' });
        } finally {
            setLoading(false);
        }
    };

    const handleShareProfile = async () => {
        try {
            const url = `${window.location.origin}/profile/${user._id || user.id}`;
            await navigator.clipboard.writeText(url);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch (err) {
            console.error('Failed to copy link:', err);
        }
    };

    if (!user) return <div className="pt-32 text-center text-gray-500">Loading profile...</div>;

    return (
        <div className="min-h-screen bg-gray-50/50 pt-32 pb-20">
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="bg-brand-600 h-32 relative">
                        <div className="absolute -bottom-12 left-8 w-24 h-24 rounded-2xl bg-white p-1 shadow-md">
                            <div className="w-full h-full rounded-xl bg-gray-100 flex items-center justify-center text-3xl font-bold text-gray-400">
                                {user.name.charAt(0)}
                            </div>
                        </div>
                    </div>

                    <div className="pt-16 pb-12 px-8">
                        <div className="flex justify-between items-start mb-8">
                            <div>
                                <h1 className="text-3xl font-display font-extrabold text-gray-900">{user.name}</h1>
                                <p className="text-gray-500">{user.role === 'employer' ? 'Employer' : 'Job Seeker'}</p>
                            </div>
                            <div className="flex flex-col md:flex-row items-center gap-3">
                                <button
                                    onClick={handleShareProfile}
                                    className={`px-4 py-2 rounded-xl text-xs font-bold border transition-all ${copied ? 'bg-green-50 text-green-600 border-green-100' : 'bg-gray-50 text-gray-600 border-gray-100 hover:bg-brand-50 hover:text-brand-600 hover:border-brand-100'}`}
                                >
                                    {copied ? 'Link Copied!' : 'Share Profile'}
                                </button>
                                <span className="px-3 py-1 bg-brand-50 text-brand-600 text-xs font-bold rounded-full border border-brand-100 uppercase tracking-wider">
                                    Active Profile
                                </span>
                            </div>
                        </div>

                        {message.text && (
                            <div className={`mb-6 p-4 rounded-xl text-sm font-medium ${message.type === 'success' ? 'bg-green-50 text-green-700 border border-green-100' : 'bg-red-50 text-red-700 border border-red-100'}`}>
                                {message.text}
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">Display Name</label>
                                    <input
                                        name="name"
                                        value={profileData.name}
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-brand-500 text-gray-900"
                                    />
                                </div>
                                {user.role === 'employer' && (
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-2">Company Name</label>
                                        <input
                                            name="companyName"
                                            value={profileData.companyName}
                                            onChange={handleChange}
                                            className="w-full px-4 py-3 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-brand-500 text-gray-900"
                                        />
                                    </div>
                                )}
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">Location</label>
                                    <input
                                        name="location"
                                        value={profileData.location}
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-brand-500 text-gray-900"
                                        placeholder="e.g. San Francisco, CA"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">Website</label>
                                    <input
                                        name="website"
                                        value={profileData.website}
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-brand-500 text-gray-900"
                                        placeholder="https://example.com"
                                    />
                                </div>
                            </div>

                            {user.role === 'seeker' && (
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">Skills (comma separated)</label>
                                    <input
                                        name="skills"
                                        value={profileData.skills}
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-brand-500 text-gray-900"
                                        placeholder="React, Node.js, TailwindCSS"
                                    />
                                </div>
                            )}

                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">Bio</label>
                                <textarea
                                    name="bio"
                                    value={profileData.bio}
                                    onChange={handleChange}
                                    rows="4"
                                    className="w-full px-4 py-3 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-brand-500 text-gray-900 resize-none"
                                    placeholder="Tell us about yourself or your company..."
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full bg-brand-600 text-white py-4 rounded-2xl font-bold hover:bg-brand-700 shadow-glow transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {loading ? 'Saving Changes...' : 'Save Profile'}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Profile;
