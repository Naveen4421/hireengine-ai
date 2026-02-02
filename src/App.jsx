import React, { useState } from 'react';
import { User, Shield, ArrowRight, BookOpen } from 'lucide-react';
import { motion } from 'framer-motion';
import ProfileSetup from './components/ProfileSetup';
import InterviewRoom from './components/InterviewRoom';
import AssessmentReport from './components/AssessmentReport';
import AdminLogin from './components/AdminLogin';
import AdminDashboard from './components/AdminDashboard';
import StudentDashboard from './components/StudentDashboard';
import StudentLogin from './components/StudentLogin';
import StudentPortal from './components/StudentPortal';
import { db } from './logic/db';

// 1. Separate Static Layout Components
const Footer = () => (
  <div className="absolute bottom-6 text-slate-600 text-[10px] font-bold uppercase tracking-[0.2em] w-full text-center">
    © 2026 ShriTEK Innovations • AI Assessment Engine
  </div>
);

const LandingPage = ({ currentUser, onStart, onProgress, onAdmin }) => (
  <div className="min-h-screen bg-[#050B14] flex flex-col items-center justify-center p-6 relative overflow-hidden font-sans">
    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-blue-600/5 rounded-full blur-[120px]" />

    <div className="relative z-10 w-full max-w-5xl flex flex-col items-center text-center">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-16"
      >
        <h1 className="text-5xl md:text-7xl font-black text-white mb-6 tracking-tight">
          ShriTEK <span className="text-blue-500">Innovations</span>
        </h1>
        {currentUser && (
          <div className="mb-8 px-6 py-2 bg-blue-500/10 border border-blue-500/20 rounded-full text-blue-400 text-xs font-bold uppercase tracking-widest inline-block">
            Welcome, {currentUser.name}
          </div>
        )}
        <p className="text-blue-400 font-bold uppercase tracking-[0.5em] mb-4 text-xs">AI Interviewer Pro</p>
        <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
          Next-generation automated assessment platform. <br className="hidden md:block" />
          Experience a professional, unbiased, and compliant interview environment.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-4xl text-left">
        <motion.div
          whileHover={{ y: -5 }}
          whileTap={{ scale: 0.98 }}
          onClick={onStart}
          className="group cursor-pointer bg-[#0A111F] border border-white/5 hover:border-blue-500/50 rounded-[2rem] p-10 transition-all duration-300 shadow-2xl relative overflow-hidden flex flex-col h-full"
        >
          <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity transform group-hover:scale-110 duration-500">
            <User size={180} className="text-blue-500" />
          </div>
          <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mb-8 shadow-lg shadow-blue-500/20 z-10">
            <BookOpen className="text-white" size={32} />
          </div>
          <h3 className="text-3xl font-bold text-white mb-3 z-10">Student Review</h3>
          <p className="text-slate-400 text-base mb-8 z-10 flex-1">Access your scheduled assessment, complete via AI, and view results instantly.</p>
          <div className="flex gap-4 z-10 mt-auto">
            <div onClick={(e) => { e.stopPropagation(); onStart(); }} className="flex items-center gap-3 text-blue-400 text-sm font-bold uppercase tracking-widest hover:text-blue-300 transition-colors">
              Start Now <ArrowRight size={18} />
            </div>
            <div onClick={(e) => { e.stopPropagation(); onProgress(); }} className="flex items-center gap-3 text-slate-400 text-sm font-bold uppercase tracking-widest hover:text-white transition-colors border-l border-white/10 pl-4">
              My Progress
            </div>
          </div>
        </motion.div>

        <motion.div
          whileHover={{ y: -5 }}
          whileTap={{ scale: 0.98 }}
          onClick={onAdmin}
          className="group cursor-pointer bg-[#0A111F] border border-white/5 hover:border-indigo-500/50 rounded-[2rem] p-10 transition-all duration-300 shadow-2xl relative overflow-hidden flex flex-col h-full"
        >
          <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity transform group-hover:scale-110 duration-500">
            <Shield size={180} className="text-indigo-500" />
          </div>
          <div className="w-16 h-16 bg-indigo-600 rounded-2xl flex items-center justify-center mb-8 shadow-lg shadow-indigo-500/20 z-10">
            <Shield className="text-white" size={32} />
          </div>
          <h3 className="text-3xl font-bold text-white mb-3 z-10">Admin Access</h3>
          <p className="text-slate-400 text-base mb-8 z-10 flex-1">Manage questions, review candidate recordings, and export detailed reports.</p>
          <div className="flex items-center gap-3 text-indigo-400 text-sm font-bold uppercase tracking-widest group-hover:text-indigo-300 transition-colors z-10 mt-auto">
            Dashboard <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </div>
        </motion.div>
      </div>
    </div>
    <Footer />
  </div>
);

function App() {
  const [view, setView] = useState('home');
  const [profile, setProfile] = useState(null);
  const [currentRecord, setCurrentRecord] = useState(null);
  const [autoDownload, setAutoDownload] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);

  // 2. Stable Navigation Callbacks
  const navigateToLogin = (context) => setView(`student-login-${context}`);
  const navigateToHome = () => setView('home');
  const navigateToPortal = () => setView('student-portal');

  const onLoginSuccess = (user, originalView) => {
    console.log("[App] Login Success. User:", user.email, "Target:", originalView);
    setCurrentUser(user);
    setView('student-portal');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setProfile(null);
    setCurrentRecord(null);
    setAutoDownload(false);
    setView('home');
  };

  const startInterview = (data) => {
    setProfile(data);
    setView('interview');
  };

  const finishInterview = async (reportData) => {
    const timestamp = new Date().toISOString();
    const fullRecord = {
      profile: profile,
      report: reportData,
      studentEmail: currentUser?.email,
      timestamp: timestamp,
      status: 'Completed'
    };

    setCurrentRecord(fullRecord);
    setAutoDownload(false);
    setView('report');

    // Background save to avoid freezing UI
    db.saveReport(fullRecord).catch(e => console.error("History save failed:", e));
  };

  // 3. Robust View Selector
  const renderView = () => {
    try {
      switch (view) {
        case 'home':
          return (
            <LandingPage
              currentUser={currentUser}
              onStart={() => currentUser ? setView('student-portal') : navigateToLogin('profile')}
              onProgress={() => currentUser ? setView('student-portal') : navigateToLogin('dashboard')}
              onAdmin={() => setView('admin-login')}
            />
          );
        case 'student-portal':
          return (
            <StudentPortal
              currentUser={currentUser}
              onStartInterview={(type) => {
                setProfile({
                  name: currentUser.name,
                  usn: currentUser.usn,
                  branch: currentUser.branch,
                  semester: currentUser.semester,
                  type,
                  duration: '5'
                });
                setView('profile');
              }}
              onViewDashboard={() => setView('student-dashboard')}
              onLogout={handleLogout}
            />
          );
        case 'profile':
          return <ProfileSetup currentUser={currentUser} existingProfile={profile} onStart={startInterview} onBack={navigateToPortal} />;
        case 'interview':
          return <InterviewRoom profile={profile} onFinish={finishInterview} />;
        case 'report':
          return <AssessmentReport record={currentRecord} autoDownload={autoDownload} onHome={navigateToPortal} />;
        case 'admin-login':
          return <AdminLogin onLogin={() => setView('admin-dashboard')} onBack={navigateToHome} />;
        case 'admin-dashboard':
          return <AdminDashboard onLogout={navigateToHome} />;
        case 'student-dashboard':
          return (
            <StudentDashboard
              currentUser={currentUser}
              onBack={navigateToPortal}
              onViewReport={(record, download = false) => {
                setCurrentRecord(record);
                setAutoDownload(download);
                setView('report');
              }}
            />
          );
        default:
          if (view.startsWith('student-login')) {
            return <StudentLogin onLogin={(user) => onLoginSuccess(user, view)} onBack={navigateToHome} />;
          }
          return <LandingPage currentUser={currentUser} onStart={navigateToHome} onProgress={navigateToHome} onAdmin={navigateToHome} />;
      }
    } catch (e) {
      console.error("View Render Crash:", e);
      return (
        <div className="h-screen w-full flex flex-col items-center justify-center p-6 text-center">
          <h2 className="text-2xl font-bold mb-4">Something went wrong</h2>
          <button onClick={() => window.location.reload()} className="bg-blue-600 px-6 py-2 rounded-lg">Reload Application</button>
        </div>
      );
    }
  };

  return (
    <div className="min-h-screen bg-[#050B14] font-sans text-white antialiased">
      {renderView()}
    </div>
  );
}

export default App;
