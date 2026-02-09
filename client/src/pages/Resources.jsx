import React, { useState, useEffect } from 'react';
import { Plus, Trash2, Link as LinkIcon, FileText, Globe, Star, Filter } from 'lucide-react';
import api from '../api';

const Resources = () => {
    const [resources, setResources] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [formData, setFormData] = useState({ title: '', subject: '', type: 'URL', url: '' });

    useEffect(() => {
        fetchResources();
    }, []);

    const fetchResources = async () => {
        try {
            const res = await api.get('/resources');
            setResources(res.data);
            setLoading(false);
        } catch (err) {
            console.error(err);
            setLoading(false);
        }
    };

    const handleCreate = async (e) => {
        e.preventDefault();
        try {
            const res = await api.post('/resources', formData);
            setResources([res.data, ...resources]);
            setShowForm(false);
            setFormData({ title: '', subject: '', type: 'URL', url: '' });
        } catch (err) {
            console.error(err);
        }
    };

    const toggleFavorite = async (id, currentFav) => {
        try {
            const res = await api.put(`/resources/${id}`, { isFavorite: !currentFav });
            setResources(resources.map(r => r._id === id ? res.data : r));
        } catch (err) {
            console.error(err);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Delete this resource?')) return;
        try {
            await api.delete(`/resources/${id}`);
            setResources(resources.filter(r => r._id !== id));
        } catch (err) {
            console.error(err);
        }
    };

    if (loading) return <div className="text-center p-10">Loading resources...</div>;

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-3xl font-bold text-gray-800">Study Resources</h2>
                    <p className="text-gray-500">Curate your learning materials.</p>
                </div>
                <button
                    onClick={() => setShowForm(!showForm)}
                    className="btn-primary flex items-center gap-2"
                >
                    <Plus size={20} />
                    Add Resource
                </button>
            </div>

            {showForm && (
                <div className="glass-card p-6 animate-in slide-in-from-top duration-300">
                    <h3 className="text-xl font-bold mb-4">New Resource</h3>
                    <form onSubmit={handleCreate} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <input
                            type="text" placeholder="Resource Title" required
                            className="p-2 border rounded-lg"
                            value={formData.title} onChange={e => setFormData({ ...formData, title: e.target.value })}
                        />
                        <input
                            type="text" placeholder="Subject" required
                            className="p-2 border rounded-lg"
                            value={formData.subject} onChange={e => setFormData({ ...formData, subject: e.target.value })}
                        />
                        <select
                            className="p-2 border rounded-lg"
                            value={formData.type} onChange={e => setFormData({ ...formData, type: e.target.value })}
                        >
                            <option value="URL">URL / Website</option>
                            <option value="PDF">PDF Document</option>
                            <option value="File">Other File</option>
                        </select>
                        <input
                            type="text" placeholder="URL or File Link" required
                            className="p-2 border rounded-lg"
                            value={formData.url} onChange={e => setFormData({ ...formData, url: e.target.value })}
                        />
                        <div className="md:col-span-2 flex justify-end gap-3">
                            <button type="button" onClick={() => setShowForm(false)} className="px-4 py-2 text-gray-600">Cancel</button>
                            <button type="submit" className="btn-primary">Save Resource</button>
                        </div>
                    </form>
                </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {resources.length === 0 ? (
                    <div className="col-span-full py-20 text-center text-gray-500">
                        No resources yet. Add some links or documents!
                    </div>
                ) : (
                    resources.map((res) => (
                        <div key={res._id} className="glass-card p-5 group flex flex-col hover:shadow-md transition-all">
                            <div className="flex justify-between items-start mb-4">
                                <div className={`p-2 rounded-lg ${res.type === 'PDF' ? 'bg-red-50 text-red-600' :
                                        res.type === 'URL' ? 'bg-blue-50 text-blue-600' : 'bg-gray-50 text-gray-600'
                                    }`}>
                                    {res.type === 'URL' ? <Globe size={20} /> : <FileText size={20} />}
                                </div>
                                <div className="flex gap-2">
                                    <button onClick={() => toggleFavorite(res._id, res.isFavorite)} className={`${res.isFavorite ? 'text-amber-500' : 'text-gray-300'} hover:text-amber-500 transition-colors`}>
                                        <Star size={18} fill={res.isFavorite ? "currentColor" : "none"} />
                                    </button>
                                    <button onClick={() => handleDelete(res._id)} className="text-gray-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all">
                                        <Trash2 size={18} />
                                    </button>
                                </div>
                            </div>
                            <h4 className="text-lg font-bold mb-1 line-clamp-1">{res.title}</h4>
                            <p className="text-xs font-bold text-gray-400 uppercase mb-4">{res.subject}</p>
                            <a
                                href={res.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mt-auto flex items-center justify-center gap-2 py-2 px-4 border border-primary text-primary rounded-lg font-medium hover:bg-primary hover:text-white transition-all"
                            >
                                <LinkIcon size={16} />
                                Open Resource
                            </a>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default Resources;
