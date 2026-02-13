import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import API from '../api/axios';
import { UserPlus, CloudUpload, FolderOpen, LogOut, BookCheck, FileStack } from 'lucide-react';

const Dashboard = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState({ syllabus_uploaded: 0, files_uploaded: 0 });

  // Fetch real stats from your backend /dashboard-stats route
  useEffect(() => {
    const fetchStats = async () => {
      try {
        const { data } = await API.get('/dashboard-stats');
        setStats(data);
      } catch (err) {
        console.error("Failed to fetch dashboard stats", err);
      }
    };
    fetchStats();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-6xl mx-auto px-6 py-10">
        <nav className="flex justify-between items-center mb-16">
          <h1 className="text-2xl font-bold text-indigo-600">StudySync</h1>
          <div className="flex items-center gap-6">
            <Link to="/create-profile" className="text-slate-600 hover:text-indigo-600 font-medium">Create Profile</Link>
            <Link to="/my-uploads" className="text-slate-600 hover:text-indigo-600 font-medium">My Uploads</Link>
            <button onClick={handleLogout} className="flex items-center gap-2 text-red-500 font-medium hover:text-red-600 transition">
              <LogOut size={18} /> Logout
            </button>
          </div>
        </nav>

        <header className="mb-12">
          <h2 className="text-4xl font-bold text-slate-900 mb-2">Welcome back! 👋</h2>
          <p className="text-slate-500">Manage your study progress and uploads below.</p>
        </header>

        {/* --- STATS SECTION (Added to match your backend) --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-xl flex items-center justify-center">
              <BookCheck size={24} />
            </div>
            <div>
              <p className="text-sm text-slate-500 font-medium">Syllabus Processed</p>
              <h4 className="text-2xl font-bold text-slate-900">{stats.syllabus_uploaded}</h4>
            </div>
          </div>
          <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center">
              <FileStack size={24} />
            </div>
            <div>
              <p className="text-sm text-slate-500 font-medium">Total Files</p>
              <h4 className="text-2xl font-bold text-slate-900">{stats.files_uploaded}</h4>
            </div>
          </div>
        </div>

        {/* --- ACTION CARDS --- */}
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { 
              title: "Create Study Profile", 
              link: "/create-profile", 
              icon: <UserPlus />, 
              color: "bg-blue-500" 
            },
            { 
              title: "Upload Material", 
              link: "/upload", // Ensure this route matches your Upload component path
              icon: <CloudUpload />, 
              color: "bg-indigo-500" 
            },
            { 
              title: "View My Uploads", 
              link: "/my-uploads", 
              icon: <FolderOpen />, 
              color: "bg-emerald-500" 
            },
          ].map((action, i) => (
            <Link 
              key={i} 
              to={action.link} 
              className="p-8 bg-white border border-slate-100 rounded-3xl shadow-sm hover:shadow-lg transition-all flex flex-col items-center text-center group"
            >
              <div className={`w-16 h-16 ${action.color} text-white rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                {action.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-800">{action.title}</h3>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;