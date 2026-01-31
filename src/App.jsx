import React, { useState } from 'react';
import { User, Shield, ArrowRight, BookOpen } from 'lucide-react';
import { motion } from 'framer-motion';
import ProfileSetup from './components/ProfileSetup';
import InterviewRoom from './components/InterviewRoom';
import AssessmentReport from './components/AssessmentReport';
import AdminLogin from './components/AdminLogin';
import AdminDashboard from './components/AdminDashboard';

function App() {
  const [view, setView] = useState('home');
  const [profile, setProfile] = useState(null);
  const [report, setReport] = useState(null);

  const startInterview = (data) => {
    setProfile(data);
    setView('interview');
  };

  const finishInterview = (reportData) => {
    const resultRecord = {
      profile: profile,
      report: reportData,
      timestamp: new Date().toISOString(),
      status: 'Completed'
    };

    // Save to LS
    const existing = JSON.parse(localStorage.getItem('interview_results') || '[]');
    localStorage.setItem('interview_results', JSON.stringify([...existing, resultRecord]));

    setReport(reportData);
    setView('report');
  };

  // Landing Page Component - ShriTEK Style
  const LandingPage = () => (
    <div className="min-h-screen bg-[#050B14] flex flex-col items-center justify-center p-6 relative overflow-hidden font-sans">
      {/* Background Glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-blue-600/5 rounded-full blur-[120px]" />

      <div className="relative z-10 w-full max-w-5xl flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-16"
        >
          <h1 className="text-5xl md:text-7xl font-black text-white mb-6 tracking-tight">
            AI Interviewer <span className="text-blue-500">Pro</span>
          </h1>
          <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            Next-generation automated assessment platform. <br className="hidden md:block" />
            Experience a professional, unbiased, and compliant interview environment.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-4xl">
          {/* Student Card */}
          <motion.div
            whileHover={{ y: -5 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setView('profile')}
            className="group cursor-pointer bg-[#0A111F] border border-white/5 hover:border-blue-500/50 rounded-[2rem] p-10 text-left transition-all duration-300 shadow-2xl relative overflow-hidden flex flex-col h-full"
          >
            <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity transform group-hover:scale-110 duration-500">
              <User size={180} className="text-blue-500" />
            </div>

            <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mb-8 shadow-lg shadow-blue-500/20 z-10">
              <BookOpen className="text-white" size={32} />
            </div>

            <h3 className="text-3xl font-bold text-white mb-3 z-10">Student Review</h3>
            <p className="text-slate-400 text-base mb-8 z-10 flex-1">Access your scheduled assessment, complete via AI, and view results instantly.</p>

            <div className="flex items-center gap-3 text-blue-400 text-sm font-bold uppercase tracking-widest group-hover:text-blue-300 transition-colors z-10">
              Login Now <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </div>
          </motion.div>

          {/* Admin Card */}
          <motion.div
            whileHover={{ y: -5 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setView('admin-login')}
            className="group cursor-pointer bg-[#0A111F] border border-white/5 hover:border-indigo-500/50 rounded-[2rem] p-10 text-left transition-all duration-300 shadow-2xl relative overflow-hidden flex flex-col h-full"
          >
            <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity transform group-hover:scale-110 duration-500">
              <Shield size={180} className="text-indigo-500" />
            </div>

            <div className="w-16 h-16 bg-indigo-600 rounded-2xl flex items-center justify-center mb-8 shadow-lg shadow-indigo-500/20 z-10">
              <Shield className="text-white" size={32} />
            </div>

            <h3 className="text-3xl font-bold text-white mb-3 z-10">Admin Access</h3>
            <p className="text-slate-400 text-base mb-8 z-10 flex-1">Manage questions, review candidate recordings, and export detailed reports.</p>

            <div className="flex items-center gap-3 text-indigo-400 text-sm font-bold uppercase tracking-widest group-hover:text-indigo-300 transition-colors z-10">
              Dashboard <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </div>
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-6 text-slate-600 text-xs font-medium tracking-wide">
        Powered by AntiGravity AI Engine • Secure Environment
      </div>
    </div>
  );

  return (
    <div className="app-container font-sans text-text-main bg-[#050B14]">
      {view === 'home' && <LandingPage />}

      {view === 'profile' && (
        <ProfileSetup
          onStart={startInterview}
          onBack={() => setView('home')}
        />
      )}

      {view === 'interview' && (
        <InterviewRoom
          profile={profile}
          onFinish={finishInterview}
        />
      )}

      {view === 'report' && (
        <AssessmentReport
          report={report}
          onHome={() => setView('home')}
        />
      )}

      {view === 'admin-login' && (
        <AdminLogin
          onLogin={() => setView('admin-dashboard')}
          onBack={() => setView('home')}
        />
      )}

      {view === 'admin-dashboard' && (
        <AdminDashboard
          onLogout={() => setView('home')}
        />
      )}
    </div>
  );
}

export default App;
