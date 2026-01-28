import React, { useState } from 'react';
import ProfileSetup from './components/ProfileSetup';
import InterviewRoom from './components/InterviewRoom';
import AssessmentReport from './components/AssessmentReport';

function App() {
  const [stage, setStage] = useState('profile'); // 'profile', 'interview', 'report'
  const [profile, setProfile] = useState(null);
  const [report, setReport] = useState(null);

  const startInterview = (data) => {
    setProfile(data);
    setStage('interview');
  };

  const finishInterview = (data) => {
    setReport(data);
    setStage('report');
  };

  return (
    <div className="app-container">
      {stage === 'profile' && <ProfileSetup onStart={startInterview} />}
      {stage === 'interview' && <InterviewRoom profile={profile} onFinish={finishInterview} />}
      {stage === 'report' && <AssessmentReport report={report} />}
    </div>
  );
}

export default App;
