import { Link, useNavigate } from 'react-router-dom';
import { BookOpen, Upload, LayoutDashboard } from 'lucide-react';

const Home = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  const handleFeatureClick = () => {
    if (!token) {
      alert("Sign up to access this feature.");
      navigate('/register');
    } else {
      navigate('/dashboard');
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-8 py-6 bg-white border-b border-slate-100">
        <div className="text-2xl font-bold text-indigo-600 tracking-tight">StudySync</div>
        <div className="space-x-4">
          <Link to="/login" className="text-slate-600 hover:text-indigo-600 font-medium transition">Login</Link>
          <Link to="/register" className="bg-indigo-600 text-white px-5 py-2 rounded-lg font-medium hover:bg-indigo-700 transition shadow-md">Register</Link>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="flex-grow flex flex-col items-center justify-center text-center px-4 py-20 bg-gradient-to-b from-white to-slate-50">
        <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 mb-6 tracking-tight">
          Plan Smarter. <span className="text-indigo-600">Study Better.</span>
        </h1>
        <p className="text-lg text-slate-600 max-w-2xl mb-10 leading-relaxed">
          Upload your study material, generate structured insights, and manage your learning efficiently with our AI-driven dashboard.
        </p>
        <div className="flex gap-4">
          <Link to="/register" className="bg-indigo-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-indigo-700 transition shadow-lg hover:shadow-indigo-200">Get Started</Link>
          <Link to="/login" className="bg-white border border-slate-200 text-slate-700 px-8 py-3 rounded-xl font-semibold hover:bg-slate-50 transition">Login</Link>
        </div>
      </header>

      {/* Features */}
      <section className="px-8 py-20 grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {[
          { icon: <BookOpen />, title: "Personalized Profile", desc: "Customize subjects and goals." },
          { icon: <Upload />, title: "Smart Uploads", desc: "Extract structured headings from PDFs." },
          { icon: <LayoutDashboard />, title: "File Dashboard", desc: "Manage all materials in one place." }
        ].map((feature, i) => (
          <div 
            key={i} 
            onClick={handleFeatureClick}
            className="group p-8 bg-white border border-slate-100 rounded-2xl shadow-sm hover:shadow-xl hover:-translate-y-1 transition duration-300 cursor-pointer"
          >
            <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-lg flex items-center justify-center mb-6 group-hover:bg-indigo-600 group-hover:text-white transition">
              {feature.icon}
            </div>
            <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
            <p className="text-slate-500 mb-4">{feature.desc}</p>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Sign up to access</span>
          </div>
        ))}
      </section>
    </div>
  );
};

export default Home;