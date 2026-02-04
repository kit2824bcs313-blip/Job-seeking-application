import { useContext, useEffect, useState } from 'react';
import axios from 'axios';
import AuthContext from '../context/AuthContext';
import JobCard from '../components/JobCard';

const Dashboard = () => {
    const { user } = useContext(AuthContext);
    const [myJobs, setMyJobs] = useState([]);
    const [applications, setApplications] = useState([]);
    const [newJob, setNewJob] = useState({ title: '', description: '', company: user?.profile?.companyName || '', location: '', salary: '', type: 'Full-time', category: 'Development' });
    const [editingJob, setEditingJob] = useState(null);

    useEffect(() => {
        if (user?.role === 'employer') {
            fetchEmployerData();
            if (user?.profile?.companyName) {
                setNewJob(prev => ({ ...prev, company: user.profile.companyName }));
            }
        } else if (user?.role === 'seeker') {
            fetchSeekerData();
        }
    }, [user]);

    const fetchEmployerData = async () => {
        const token = localStorage.getItem('token');
        try {
            const [jobsRes, appsRes] = await Promise.all([
                axios.get('/api/jobs'),
                axios.get('/api/applications/employer', { headers: { 'x-auth-token': token } })
            ]);
            const myPostedJobs = jobsRes.data.filter(j => j.employer === user._id || j.employer === user.id);
            setMyJobs(myPostedJobs);
            setApplications(appsRes.data);
        } catch (error) {
            console.error("Error fetching data", error);
        }
    };

    const fetchSeekerData = async () => {
        const token = localStorage.getItem('token');
        try {
            const res = await axios.get('/api/applications/my-applications', {
                headers: { 'x-auth-token': token }
            });
            setApplications(res.data);
        } catch (error) {
            console.error(error);
        }
    };

    const handlePostJob = async (e) => {
        e.preventDefault();
        try {
            if (editingJob) {
                await axios.put(`/api/jobs/${editingJob._id}`, newJob, {
                    headers: { 'x-auth-token': localStorage.getItem('token') }
                });
                alert('Job Updated!');
            } else {
                await axios.post('/api/jobs', newJob, {
                    headers: { 'x-auth-token': localStorage.getItem('token') }
                });
                alert('Job Posted!');
            }
            fetchEmployerData();
            setNewJob({ ...newJob, title: '', description: '', location: '', salary: '' });
            setEditingJob(null);
        } catch (err) {
            alert('Error saving job');
        }
    };

    const handleEditClick = (job) => {
        setEditingJob(job);
        setNewJob({
            title: job.title,
            description: job.description,
            company: job.company,
            location: job.location,
            salary: job.salary,
            type: job.type,
            category: job.category
        });
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleStatusUpdate = async (appId, status) => {
        try {
            await axios.put(`/api/applications/${appId}/status`, { status }, {
                headers: { 'x-auth-token': localStorage.getItem('token') }
            });
            fetchEmployerData();
        } catch (err) {
            alert('Error updating status');
        }
    };

    const handleDeleteJob = async (id) => {
        if (!confirm('Are you sure you want to delete this job?')) return;
        try {
            await axios.delete(`/api/jobs/${id}`, {
                headers: { 'x-auth-token': localStorage.getItem('token') }
            });
            fetchEmployerData();
        } catch (err) {
            alert('Error deleting job');
        }
    };

    if (!user) return <div className="min-h-screen flex justify-center items-center"><p className="text-gray-500">Loading dashboard...</p></div>;

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
                <p className="text-gray-500 mt-1">Welcome back, {user.name} ({user.role === 'employer' ? 'Employer' : 'Job Seeker'})</p>
            </div>

            {user.role === 'employer' ? (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    {/* Post Job Form */}
                    <div className="lg:col-span-4">
                        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 sticky top-24">
                            <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                                <span className="p-2 bg-brand-50 text-brand-600 rounded-lg mr-3">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path></svg>
                                </span>
                                {editingJob ? 'Edit Job' : 'Post a New Job'}
                            </h2>
                            {editingJob && (
                                <button
                                    onClick={() => {
                                        setEditingJob(null);
                                        setNewJob({ ...newJob, title: '', description: '', location: '', salary: '' });
                                    }}
                                    className="mb-4 text-xs font-bold text-red-500 hover:text-red-700 flex items-center gap-1"
                                >
                                    Cancel Editing
                                </button>
                            )}
                            <form onSubmit={handlePostJob} className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Job Title</label>
                                    <input placeholder="e.g. Senior React Developer" required className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition-all text-sm" onChange={e => setNewJob({ ...newJob, title: e.target.value })} value={newJob.title} />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Company</label>
                                    <input placeholder="Company Name" required className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition-all text-sm" onChange={e => setNewJob({ ...newJob, company: e.target.value })} value={newJob.company} />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
                                    <input placeholder="e.g. Remote / New York" required className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition-all text-sm" onChange={e => setNewJob({ ...newJob, location: e.target.value })} value={newJob.location} />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Salary</label>
                                        <input placeholder="$100k - $120k" className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition-all text-sm" onChange={e => setNewJob({ ...newJob, salary: e.target.value })} value={newJob.salary} />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
                                        <select className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition-all text-sm bg-white" onChange={e => setNewJob({ ...newJob, type: e.target.value })} value={newJob.type}>
                                            <option value="Full-time">Full-time</option>
                                            <option value="Part-time">Part-time</option>
                                            <option value="Contract">Contract</option>
                                            <option value="Internship">Internship</option>
                                        </select>
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                                    <select className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition-all text-sm bg-white" onChange={e => setNewJob({ ...newJob, category: e.target.value })} value={newJob.category}>
                                        <option value="Design">Design</option>
                                        <option value="Development">Development</option>
                                        <option value="Marketing">Marketing</option>
                                        <option value="Sales">Sales</option>
                                        <option value="Product">Product</option>
                                        <option value="Other">Other</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                                    <textarea placeholder="Job requirements and details..." required rows="4" className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition-all text-sm resize-none" onChange={e => setNewJob({ ...newJob, description: e.target.value })} value={newJob.description} />
                                </div>
                                <button className="w-full bg-brand-600 text-white py-2.5 rounded-lg font-semibold hover:bg-brand-700 shadow-sm transition-all text-sm">
                                    {editingJob ? 'Update Job' : 'Post Job'}
                                </button>
                            </form>
                        </div>
                    </div>

                    {/* Jobs & Applications */}
                    <div className="lg:col-span-8 space-y-8">
                        <div>
                            <h2 className="text-xl font-bold text-gray-900 mb-4">Your Posted Jobs</h2>
                            {myJobs.length > 0 ? (
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {myJobs.map(job => (
                                        <JobCard key={job._id} job={job} isEmployer={true} onDelete={handleDeleteJob} onEdit={handleEditClick} />
                                    ))}
                                </div>
                            ) : (
                                <div className="bg-white rounded-xl border border-gray-100 p-8 text-center">
                                    <p className="text-gray-500">You haven't posted any jobs yet.</p>
                                </div>
                            )}
                        </div>

                        <div>
                            <h2 className="text-xl font-bold text-gray-900 mb-4">Recent Applications</h2>
                            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                                {applications.length > 0 ? (
                                    <div className="divide-y divide-gray-100">
                                        {applications.map(app => (
                                            <div key={app._id} className="p-4 hover:bg-gray-50 transition-colors flex justify-between items-center">
                                                <div>
                                                    <p className="font-semibold text-gray-900">{app.job.title}</p>
                                                    <p className="text-sm text-gray-500">
                                                        Applicant: <span className="font-medium">
                                                            {app.applicant ? (
                                                                <Link to={`/profile/${app.applicant._id || app.applicant.id}`} className="text-brand-600 hover:underline">
                                                                    {app.applicant.name}
                                                                </Link>
                                                            ) : app.guestName}
                                                        </span>
                                                        <span className="text-xs ml-1 font-normal text-gray-400">
                                                            ({app.applicant ? app.applicant.email : app.guestEmail})
                                                        </span>
                                                        {!app.applicant && <span className="ml-2 px-1.5 py-0.5 bg-gray-100 text-[10px] text-gray-500 rounded uppercase font-bold tracking-wider">Guest</span>}
                                                    </p>
                                                </div>
                                                <div className="flex items-center gap-3">
                                                    {app.status === 'pending' ? (
                                                        <div className="flex gap-2">
                                                            <button
                                                                onClick={() => handleStatusUpdate(app._id, 'accepted')}
                                                                className="px-3 py-1 bg-green-50 text-green-700 rounded-lg text-xs font-bold hover:bg-green-600 hover:text-white transition-all"
                                                            >
                                                                Accept
                                                            </button>
                                                            <button
                                                                onClick={() => handleStatusUpdate(app._id, 'rejected')}
                                                                className="px-3 py-1 bg-red-50 text-red-700 rounded-lg text-xs font-bold hover:bg-red-600 hover:text-white transition-all"
                                                            >
                                                                Reject
                                                            </button>
                                                        </div>
                                                    ) : (
                                                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${app.status === 'accepted' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                                                            {app.status}
                                                        </span>
                                                    )}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <div className="p-8 text-center text-gray-500">No applications received yet.</div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            ) : (
                <div>
                    <h2 className="text-xl font-bold text-gray-900 mb-6">My Applications</h2>
                    {applications.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {applications.map(app => (
                                <div key={app._id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                                    <div className="flex justify-between items-start mb-4">
                                        <div>
                                            <h3 className="font-bold text-lg text-gray-900">{app.job.title}</h3>
                                            <p className="text-sm text-gray-500">{app.job.company}</p>
                                        </div>
                                        <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${app.status === 'accepted' ? 'bg-green-100 text-green-800' :
                                            app.status === 'rejected' ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800'
                                            }`}>
                                            {app.status}
                                        </span>
                                    </div>
                                    <div className="pt-4 border-t border-gray-100 mt-4 flex justify-between items-center text-sm">
                                        <span className="text-gray-400">Applied on</span>
                                        <span className="font-medium text-gray-700">{new Date(app.appliedAt).toLocaleDateString()}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-20 bg-white rounded-xl border border-gray-100">
                            <h3 className="text-lg font-medium text-gray-900">No applications found</h3>
                            <p className="text-gray-500 mt-1">Start applying to jobs to see them here!</p>
                            <a href="/" className="inline-block mt-4 text-brand-600 font-medium hover:text-brand-700">Browse Jobs &rarr;</a>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default Dashboard;
