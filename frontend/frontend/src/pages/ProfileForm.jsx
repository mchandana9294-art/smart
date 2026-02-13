import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api/axios';
import { BookOpen, Target, Calendar, ArrowLeft, Loader2, GraduationCap, Hash } from 'lucide-react';

const ProfileForm = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    subject_name: '',
    study_goals: '',
    exam_date: '',
    start_date: '',
    end_date: '',
    current_grade: '',
    total_subjects: ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    // MAPPING: We match the frontend state to your Flask backend requirements
    const payload = {
      title: formData.subject_name,      // Backend expects 'title'
      syllabus: formData.study_goals,   // Backend expects 'syllabus'
      start_date: formData.start_date,
      end_date: formData.end_date,
      subjects: formData.total_subjects, // Backend expects 'subjects'
      current_grade: formData.current_grade,
      exam_date: formData.exam_date
    };

    try {
      // Corrected Route: Your backend @app.route is '/profile'
      await API.post('/profile', payload);
      alert("Profile created successfully!");
      navigate('/dashboard');
    } catch (error) {
      console.error("Profile Error:", error);
      alert(error.response?.data?.error || "Failed to create profile. Please check your connection.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4">
      <div className="max-w-3xl mx-auto">
        <button 
          onClick={() => navigate('/dashboard')}
          className="flex items-center gap-2 text-slate-500 hover:text-indigo-600 transition mb-8 font-medium"
        >
          <ArrowLeft size={20} /> Back to Dashboard
        </button>

        <div className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden">
          <div className="bg-indigo-600 px-8 py-10 text-white text-center">
            <h2 className="text-3xl font-bold">Academic Profile Setup</h2>
            <p className="text-indigo-100 mt-2">Define your semester timeline and academic standing.</p>
          </div>

          <form onSubmit={handleSubmit} className="p-8 space-y-6">
            
            {/* Subject & Goals Section */}
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-2">
                  <BookOpen size={18} className="text-indigo-500" /> Primary Subject
                </label>
                <input
                  type="text" required placeholder="e.g. Computer Science"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none transition"
                  onChange={(e) => setFormData({ ...formData, subject_name: e.target.value })}
                />
              </div>
              <div>
                <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-2">
                  <Hash size={18} className="text-indigo-500" /> Total Subjects
                </label>
                <input
                  type="number" required placeholder="e.g. 6"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none transition"
                  onChange={(e) => setFormData({ ...formData, total_subjects: e.target.value })}
                />
              </div>
            </div>

            {/* Dates Section */}
            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-2">
                  <Calendar size={18} className="text-indigo-500" /> Start Date
                </label>
                <input
                  type="date" required
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none transition"
                  onChange={(e) => setFormData({ ...formData, start_date: e.target.value })}
                />
              </div>
              <div>
                <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-2">
                  <Calendar size={18} className="text-indigo-500" /> End Date
                </label>
                <input
                  type="date" required
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none transition"
                  onChange={(e) => setFormData({ ...formData, end_date: e.target.value })}
                />
              </div>
              <div>
                <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-2">
                  <Calendar size={18} className="text-rose-500" /> Exam Date
                </label>
                <input
                  type="date" required
                  className="w-full px-4 py-3 rounded-xl border border-rose-200 focus:ring-2 focus:ring-rose-500 outline-none transition"
                  onChange={(e) => setFormData({ ...formData, exam_date: e.target.value })}
                />
              </div>
            </div>

            {/* Grade & Goals */}
            <div className="grid md:grid-cols-2 gap-6">
               <div>
                <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-2">
                  <GraduationCap size={18} className="text-indigo-500" /> Current Grade/GPA
                </label>
                <input
                  type="text" required placeholder="e.g. A or 3.8 GPA"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none transition"
                  onChange={(e) => setFormData({ ...formData, current_grade: e.target.value })}
                />
              </div>
              <div>
                <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-2">
                  <Target size={18} className="text-indigo-500" /> Study Goals
                </label>
                <textarea
                  required rows="1"
                  placeholder="e.g. Top 5% of class"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none transition resize-none"
                  onChange={(e) => setFormData({ ...formData, study_goals: e.target.value })}
                ></textarea>
              </div>
            </div>

            <button
              type="submit" disabled={loading}
              className="w-full bg-indigo-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-indigo-700 transition-all shadow-lg flex items-center justify-center gap-3"
            >
              {loading ? <Loader2 className="animate-spin" /> : "Complete Profile"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ProfileForm;