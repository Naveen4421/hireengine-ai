import { Trophy, Target, AlertTriangle, TrendingUp, Calendar, Download, BookOpen, MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { exportToPDF } from '../logic/ReportExporter';

const AssessmentReport = ({ report }) => {
    const handleDownload = () => {
        exportToPDF('report-content', 'Interview_Feedback_Report.pdf');
    };

    return (
        <div className="min-h-screen p-10 max-w-5xl mx-auto space-y-10">
            <div id="report-content" className="space-y-10 p-4">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="glass-card p-12 text-center relative overflow-hidden"
                >
                    <div className="absolute top-0 right-0 p-8">
                        <Trophy size={80} className="text-primary opacity-20" />
                    </div>

                    <h1 className="text-5xl font-black mb-4 title-gradient">Interview Assessment</h1>
                    <p className="text-muted text-lg mb-8 uppercase tracking-widest">Performance Analysis Report</p>

                    <div className="flex justify-center gap-12 items-center">
                        <div className="text-center">
                            <div className="text-6xl font-bold text-primary mb-2">{report.overall}</div>
                            <div className="text-sm text-muted">OVERALL SCORE</div>
                        </div>
                        <div className="h-20 w-px bg-glass-border"></div>
                        <div className="text-center text-left">
                            <div className={`text-2xl font-bold mb-1 ${report.readiness === 'Ready' ? 'text-accent' : 'text-orange-400'}`}>
                                Level: {report.readiness}
                            </div>
                            <div className="text-sm text-muted">PLACEMENT READINESS</div>
                        </div>
                    </div>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {[
                        { icon: <Target />, label: 'Technical Accuracy', value: report.technical },
                        { icon: <TrendingUp />, label: 'Communication', value: report.communication },
                        { icon: <AlertTriangle />, label: 'Confidence', value: report.confidence },
                        { icon: <MessageCircle />, label: 'Fluency', value: report.fluency },
                        { icon: <BookOpen />, label: 'Vocabulary', value: report.vocabulary },
                    ].map((stat, i) => (
                        <div key={i} className="glass-card p-6 flex flex-col items-center gap-4">
                            <div className="p-3 bg-primary/10 rounded-xl text-primary">{stat.icon}</div>
                            <div className="text-2xl font-bold">{stat.value}/10</div>
                            <div className="text-xs text-muted font-bold uppercase">{stat.label}</div>
                        </div>
                    ))}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="glass-card p-8">
                        <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                            <Trophy className="text-accent" size={24} /> Key Strengths
                        </h3>
                        <ul className="space-y-4 text-text-muted">
                            {report.strengths && report.strengths.length > 0 ? (
                                report.strengths.map((strength, index) => (
                                    <li key={index} className="flex gap-3">• {strength}</li>
                                ))
                            ) : (
                                <li className="flex gap-3">• No specific strengths detected yet.</li>
                            )}
                        </ul>
                    </div>

                    <div className="glass-card p-8">
                        <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                            <AlertTriangle className="text-danger" size={24} /> Areas for Improvement
                        </h3>
                        <ul className="space-y-4 text-text-muted">
                            {report.areasForImprovement && report.areasForImprovement.length > 0 ? (
                                report.areasForImprovement.map((area, index) => (
                                    <li key={index} className="flex gap-3">• {area}</li>
                                ))
                            ) : (
                                <li className="flex gap-3">• No critical areas for improvement detected.</li>
                            )}
                        </ul>
                    </div>
                </div>

                <div className="glass-card p-10 bg-primary/5 border-primary/20">
                    <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
                        <Calendar className="text-primary" size={28} /> Personalized 30-Day Preparation Plan
                    </h3>
                    <div className="space-y-6">
                        <div className="flex gap-6">
                            <div className="min-w-32 font-bold text-primary italic">DAYS 1-10</div>
                            <div className="text-text-muted">Focus on core technical fundamentals and building a repository of 10-15 scenario-based project answers.</div>
                        </div>
                        <div className="flex gap-6">
                            <div className="min-w-32 font-bold text-primary italic">DAYS 11-20</div>
                            <div className="text-text-muted">Practice Mirror Speech. Record yourself answering common HR questions to improve facial confidence and tone.</div>
                        </div>
                        <div className="flex gap-6">
                            <div className="min-w-32 font-bold text-primary italic">DAYS 21-30</div>
                            <div className="text-text-muted">Full-length mock interviews. Focus on time-efficiency and limiting technical jargon for HR rounds.</div>
                        </div>
                    </div>
                </div>

            </div>

            <div className="flex gap-4">
                <button
                    onClick={handleDownload}
                    className="btn-primary flex-1 py-5 text-xl bg-accent hover:bg-emerald-600"
                >
                    Download PDF Feedback <Download size={24} />
                </button>
                <button
                    onClick={() => window.location.reload()}
                    className="btn-primary flex-1 py-5 text-xl"
                >
                    Restart Session
                </button>
            </div>
        </div>
    );
};

export default AssessmentReport;
