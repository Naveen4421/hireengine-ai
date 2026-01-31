import React, { useState, useEffect } from 'react';
import { Download, Search, User, LogOut, FileText, CheckCircle, Clock } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { db } from '../logic/db';
import { generateProfessionalPDF } from '../logic/ReportExporter';

const AdminDashboard = ({ onLogout }) => {
    const [students, setStudents] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        const loadData = async () => {
            const storedData = await db.getAllReports();
            setStudents(storedData.reverse());
        };
        loadData();
    }, []);

    const handleDownloadPDF = (student) => {
        generateProfessionalPDF(student);
    };

    const filteredStudents = students.filter(s =>
        s.profile.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (s.profile.usn && s.profile.usn.toLowerCase().includes(searchTerm.toLowerCase()))
    );

    return (
        <div className="min-h-screen bg-[#050B14] p-8 font-sans relative overflow-hidden">
            {/* Background Ambience */}
            <div className="absolute top-0 left-0 w-full h-[500px] bg-blue-900/5 rounded-full blur-[120px]" />

            <div className="max-w-7xl mx-auto relative z-10">
                <header className="flex justify-between items-center mb-10">
                    <div>
                        <h1 className="text-3xl font-bold title-gradient">Placement Dashboard</h1>
                        <p className="text-text-muted">Monitor student assessments</p>
                    </div>
                    <div className="flex gap-4">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-muted" size={18} />
                            <input
                                type="text"
                                className="input-field pl-10 h-full py-2"
                                placeholder="Search students..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                        <button onClick={onLogout} className="btn-primary border-accent text-accent hover:bg-accent/10">
                            <LogOut size={18} /> Logout
                        </button>
                    </div>
                </header>

                <div className="glass-card overflow-hidden">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-white/5 border-b border-white/10 text-xs uppercase tracking-wider text-text-muted">
                                <th className="p-4 pl-6">Student Name</th>
                                <th className="p-4">Branch</th>
                                <th className="p-4">Semester</th>
                                <th className="p-4">Type</th>
                                <th className="p-4">Status</th>
                                <th className="p-4 text-right pr-6">Assessment</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            {filteredStudents.length === 0 ? (
                                <tr>
                                    <td colSpan="6" className="p-8 text-center text-text-muted">No interviews recorded yet.</td>
                                </tr>
                            ) : (
                                filteredStudents.map((s, idx) => (
                                    <tr key={idx} className="hover:bg-white/5 transition-colors">
                                        <td className="p-4 pl-6 font-semibold flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary text-xs">
                                                {s.profile.name.charAt(0)}
                                            </div>
                                            <div>
                                                <div>{s.profile.name}</div>
                                                <div className="text-xs text-text-muted font-normal">{s.profile.usn || 'N/A'}</div>
                                            </div>
                                        </td>
                                        <td className="p-4 text-sm text-text-muted">{s.profile.branch}</td>
                                        <td className="p-4 text-sm text-text-muted">{s.profile.semester}</td>
                                        <td className="p-4">
                                            <span className={`px-2 py-1 rounded text-xs font-bold border ${s.profile.type === 'HR' ? 'bg-purple-500/10 border-purple-500/20 text-purple-400' : 'bg-blue-500/10 border-blue-500/20 text-blue-400'}`}>
                                                {s.profile.type}
                                            </span>
                                        </td>
                                        <td className="p-4">
                                            <span className="flex items-center gap-2 text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded border border-emerald-500/20 w-fit">
                                                <CheckCircle size={12} /> Completed
                                            </span>
                                        </td>
                                        <td className="p-4 text-right pr-6">
                                            <button
                                                onClick={() => handleDownloadPDF(s)}
                                                className="text-primary hover:text-white transition-colors p-2 hover:bg-white/10 rounded-lg inline-flex items-center gap-2 text-sm"
                                            >
                                                <FileText size={16} /> View PDF
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
