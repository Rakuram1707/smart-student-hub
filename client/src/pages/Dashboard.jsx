import React, { useEffect, useState } from 'react';
import { Clock, CheckCircle, AlertCircle, List } from 'lucide-react';
import api from '../api';

const Dashboard = () => {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    const [stats, setStats] = useState({ totalTasks: 0, completedTasks: 0, pendingTasks: 0 });
    const [urgentTasks, setUrgentTasks] = useState([]);

    useEffect(() => {
        const fetchStats = async () => {
            const res = await api.get('/tasks');
            const allTasks = res.data;

            // Inject default demo tasks if none exist
            if (allTasks.length === 0) {
                const demoTasks = [
                    { _id: 'd1', title: 'Math Assignment', subject: 'Calculus', deadline: '2026-02-10', priority: 'High', status: 'Pending', isShared: true },
                    { _id: 'd2', title: 'Physics Research', subject: 'Mechanics', deadline: '2026-02-12', priority: 'Medium', status: 'Pending', isShared: false }
                ];
                localStorage.setItem('tasks', JSON.stringify(demoTasks));
                setStats({ totalTasks: 2, completedTasks: 0, pendingTasks: 2 });
                setUrgentTasks(demoTasks);
            } else {
                const completed = allTasks.filter(t => t.status === 'Completed').length;
                setStats({
                    totalTasks: allTasks.length,
                    completedTasks: completed,
                    pendingTasks: allTasks.length - completed
                });
                setUrgentTasks(allTasks.filter(t => t.status === 'Pending').slice(0, 3));
            }
        };
        fetchStats();
    }, []);

    const StatCard = ({ icon: Icon, label, value, color }) => (
        <div className="glass-card p-6 flex items-center space-x-4">
            <div className={`p-3 rounded-full ${color}`}>
                <Icon size={24} className="text-white" />
            </div>
            <div>
                <p className="text-sm text-gray-500 font-medium">{label}</p>
                <p className="text-2xl font-bold">{value}</p>
            </div>
        </div>
    );

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <header>
                <h2 className="text-3xl font-bold text-gray-800">Hello, {user.name}! 👋</h2>
                <p className="text-gray-500 mt-1">Here's what's happening in your study hub today.</p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <StatCard icon={List} label="Total Tasks" value={stats.totalTasks} color="bg-indigo-500" />
                <StatCard icon={CheckCircle} label="Completed" value={stats.completedTasks} color="bg-emerald-500" />
                <StatCard icon={Clock} label="Pending" value={stats.pendingTasks} color="bg-amber-500" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <section className="glass-card p-6">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="text-xl font-bold flex items-center gap-2">
                            <AlertCircle className="text-red-500" />
                            Urgent Tasks
                        </h3>
                        <button className="text-primary hover:underline text-sm font-medium">View All</button>
                    </div>
                    <div className="space-y-4">
                        {urgentTasks.map((task, idx) => (
                            <div key={idx} className="flex items-center justify-between p-4 border border-gray-100 rounded-xl hover:bg-gray-50 transition-colors">
                                <div>
                                    <p className="font-semibold">{task.title}</p>
                                    <p className="text-sm text-gray-500">Deadline: {task.deadline}</p>
                                </div>
                                <span className={`px-3 py-1 rounded-full text-xs font-bold ${task.urgency === 'High' ? 'bg-red-100 text-red-600' : 'bg-amber-100 text-amber-600'
                                    }`}>
                                    {task.urgency}
                                </span>
                            </div>
                        ))}
                    </div>
                </section>

                <section className="glass-card p-6 bg-gradient-to-br from-indigo-500 to-primary text-white">
                    <h3 className="text-xl font-bold mb-4">Quick Tip 💡</h3>
                    <p className="opacity-90">
                        "The secret of getting ahead is getting started." Breaking down large tasks into smaller steps makes them much easier to manage!
                    </p>
                    <button className="mt-6 px-6 py-2 bg-white text-primary rounded-lg font-bold hover:bg-opacity-90 transition-all">
                        Add New Task
                    </button>
                </section>
            </div>
        </div>
    );
};

export default Dashboard;
