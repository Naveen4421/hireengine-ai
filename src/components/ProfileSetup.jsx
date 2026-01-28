import React, { useState } from 'react';
import { Play, User, BookOpen, Layers } from 'lucide-react';
import { motion } from 'framer-motion';

const ProfileSetup = ({ onStart }) => {
    const [profile, setProfile] = useState({
        type: 'Technical',
        branch: 'CSE',
        level: 'Intermediate',
        duration: '3'
    });

    return (
        <div className="min-h-screen flex items-center justify-center p-6">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-card p-10 max-w-lg w-full"
            >
                <h1 className="text-4xl font-bold mb-2 title-gradient">ShriTEK HR</h1>
                <p className="text-muted mb-8">Set your profile to begin the session</p>

                <div className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium mb-2 flex items-center gap-2">
                            <User size={16} className="text-primary" /> Interview Type
                        </label>
                        <select
                            className="input-field"
                            value={profile.type}
                            onChange={(e) => setProfile({ ...profile, type: e.target.value })}
                        >
                            <option>Technical</option>
                            <option>HR</option>
                            <option>IT</option>
                            <option>Company-Specific</option>
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-2 flex items-center gap-2">
                            <BookOpen size={16} className="text-primary" /> Branch / Specialization
                        </label>
                        <select
                            className="input-field"
                            value={profile.branch}
                            onChange={(e) => setProfile({ ...profile, branch: e.target.value })}
                        >
                            <option>CSE</option>
                            <option>AI&DS</option>
                            <option>ISE</option>
                            <option>ECE</option>
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-2 flex items-center gap-2">
                            <Layers size={16} className="text-primary" /> Interview Level
                        </label>
                        <select
                            className="input-field"
                            value={profile.level}
                            onChange={(e) => setProfile({ ...profile, level: e.target.value })}
                        >
                            <option>Beginner</option>
                            <option>Intermediate</option>
                            <option>Advanced</option>
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-2 flex items-center gap-2">
                            <Layers size={16} className="text-primary" /> Interview Duration
                        </label>
                        <select
                            className="input-field"
                            value={profile.duration}
                            onChange={(e) => setProfile({ ...profile, duration: e.target.value })}
                        >
                            <option value="3">3 Minutes (Fast-paced)</option>
                            <option value="5">5 Minutes (Standard)</option>
                        </select>
                    </div>

                    <button
                        onClick={() => onStart(profile)}
                        className="btn-primary w-full justify-center mt-6 text-lg py-4"
                    >
                        Start Interview <Play size={20} />
                    </button>
                </div>
            </motion.div>
        </div>
    );
};

export default ProfileSetup;
