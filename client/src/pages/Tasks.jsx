import React, { useState, useEffect } from 'react';
import { Plus, Trash2, CheckCircle, Clock, Filter, AlertTriangle, Share2 } from 'lucide-react';
import api from '../api';

const Tasks = () => {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [formData, setFormData] = useState({ title: '', subject: '', deadline: '', priority: 'Medium' });

    useEffect(() => {
        fetchTasks();
    }, []);

    const fetchTasks = async () => {
        try {
            const res = await api.get('/tasks');
            setTasks(res.data);
            setLoading(false);
        } catch (err) {
            console.error(err);
            setLoading(false);
        }
    };

    const handleCreate = async (e) => {
        e.preventDefault();
        try {
            const res = await api.post('/tasks', formData);
            setTasks([...tasks, res.data]);
            setShowForm(false);
            setFormData({ title: '', subject: '', deadline: '', priority: 'Medium' });
        } catch (err) {
            console.error(err);
        }
    };

    const toggleStatus = async (id, currentStatus) => {
        const newStatus = currentStatus === 'Pending' ? 'Completed' : 'Pending';
        try {
            const res = await api.put(`/tasks/${id}`, { status: newStatus });
            setTasks(tasks.map(t => t._id === id ? res.data : t));
        } catch (err) {
            console.error(err);
        }
    };

    const toggleShare = async (id, currentShared) => {
        try {
            const res = await api.put(`/tasks/${id}`, { isShared: !currentShared });
            setTasks(tasks.map(t => t._id === id ? res.data : t));
        } catch (err) {
            console.error(err);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Delete this task?')) return;
        try {
            await api.delete(`/tasks/${id}`);
            setTasks(tasks.filter(t => t._id !== id));
        } catch (err) {
            console.error(err);
        }
    };

    if (loading) return <div className="text-center p-10">Loading tasks...</div>;

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-3xl font-bold text-gray-800">Your Tasks</h2>
                    <p className="text-gray-500">Manage your academic workload efficiently.</p>
                </div>
                <button
                    onClick={() => setShowForm(!showForm)}
                    className="btn-primary flex items-center gap-2"
                >
                    <Plus size={20} />
                    Add Task
                </button>
            </div>

            {showForm && (
                <div className="glass-card p-6 animate-in slide-in-from-top duration-300">
                    <h3 className="text-xl font-bold mb-4">New Task</h3>
                    <form onSubmit={handleCreate} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <input
                            type="text" placeholder="Task Title" required
                            className="p-2 border rounded-lg"
                            value={formData.title} onChange={e => setFormData({ ...formData, title: e.target.value })}
                        />
                        <input
                            type="text" placeholder="Subject" required
                            className="p-2 border rounded-lg"
                            value={formData.subject} onChange={e => setFormData({ ...formData, subject: e.target.value })}
                        />
                        <input
                            type="date" required
                            className="p-2 border rounded-lg"
                            value={formData.deadline} onChange={e => setFormData({ ...formData, deadline: e.target.value })}
                        />
                        <select
                            className="p-2 border rounded-lg"
                            value={formData.priority} onChange={e => setFormData({ ...formData, priority: e.target.value })}
                        >
                            <option value="Low">Low Priority</option>
                            <option value="Medium">Medium Priority</option>
                            <option value="High">High Priority</option>
                        </select>
                        <div className="md:col-span-2 flex justify-end gap-3">
                            <button type="button" onClick={() => setShowForm(false)} className="px-4 py-2 text-gray-600">Cancel</button>
                            <button type="submit" className="btn-primary">Save Task</button>
                        </div>
                    </form>
                </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {tasks.length === 0 ? (
                    <div className="col-span-full py-20 text-center text-gray-500">
                        No tasks found. Click "Add Task" to get started!
                    </div>
                ) : (
                    tasks.map((task) => (
                        <div key={task._id} className="glass-card p-5 group hover:shadow-md transition-all">
                            <div className="flex justify-between items-start mb-3">
                                <span className={`px-2 py-0.5 rounded text-xs font-bold uppercase ${task.priority === 'High' ? 'bg-red-100 text-red-600' :
                                    task.priority === 'Medium' ? 'bg-amber-100 text-amber-600' : 'bg-emerald-100 text-emerald-600'
                                    }`}>
                                    {task.priority}
                                </span>
                                <div className="flex gap-2">
                                    <button
                                        onClick={() => toggleShare(task._id, task.isShared)}
                                        className={`p-1 rounded transition-colors ${task.isShared ? 'text-primary bg-indigo-50 font-bold' : 'text-gray-300 hover:text-primary'}`}
                                        title={task.isShared ? "Shared" : "Share"}
                                    >
                                        <Share2 size={18} />
                                    </button>
                                    <button onClick={() => handleDelete(task._id)} className="text-gray-400 hover:text-red-500">
                                        <Trash2 size={18} />
                                    </button>
                                </div>
                            </div>
                            <h4 className={`text-lg font-bold mb-1 ${task.status === 'Completed' ? 'line-through text-gray-400' : ''}`}>
                                {task.title}
                            </h4>
                            <p className="text-sm text-gray-500 mb-4">{task.subject}</p>
                            <div className="flex items-center justify-between mt-auto">
                                <div className="flex items-center gap-2 text-sm text-gray-500">
                                    <Clock size={16} />
                                    {new Date(task.deadline).toLocaleDateString()}
                                </div>
                                <button
                                    onClick={() => toggleStatus(task._id, task.status)}
                                    className={`flex items-center gap-1 text-sm font-bold ${task.status === 'Completed' ? 'text-emerald-600' : 'text-primary'
                                        }`}
                                >
                                    {task.status === 'Completed' ? (
                                        <><CheckCircle size={18} /> Done</>
                                    ) : (
                                        <><Clock size={18} /> Pending</>
                                    )}
                                </button>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default Tasks;
