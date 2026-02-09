import React, { useState, useEffect } from 'react';
import { Plus, Trash2, Search, FileText, Filter, Share2 } from 'lucide-react';
import api from '../api';

const Notes = () => {
    const [notes, setNotes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [search, setSearch] = useState('');
    const [formData, setFormData] = useState({ title: '', subject: '', content: '' });

    useEffect(() => {
        fetchNotes();
    }, []);

    const fetchNotes = async () => {
        try {
            const res = await api.get('/notes');
            setNotes(res.data);
            setLoading(false);
        } catch (err) {
            console.error(err);
            setLoading(false);
        }
    };

    const handleCreate = async (e) => {
        e.preventDefault();
        try {
            const res = await api.post('/notes', formData);
            setNotes([res.data, ...notes]);
            setShowForm(false);
            setFormData({ title: '', subject: '', content: '' });
        } catch (err) {
            console.error(err);
        }
    };

    const toggleShare = async (id, currentShared) => {
        try {
            const res = await api.put(`/notes/${id}`, { isShared: !currentShared });
            setNotes(notes.map(n => n._id === id ? res.data : n));
        } catch (err) {
            console.error(err);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Delete this note?')) return;
        try {
            await api.delete(`/notes/${id}`);
            setNotes(notes.filter(n => n._id !== id));
        } catch (err) {
            console.error(err);
        }
    };

    const filteredNotes = notes.filter(n =>
        n.title.toLowerCase().includes(search.toLowerCase()) ||
        n.subject.toLowerCase().includes(search.toLowerCase())
    );

    if (loading) return <div className="text-center p-10">Loading notes...</div>;

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center text-wrap">
                <div>
                    <h2 className="text-3xl font-bold text-gray-800">Study Notes</h2>
                    <p className="text-gray-500">Capture and organize your learning.</p>
                </div>
                <button
                    onClick={() => setShowForm(!showForm)}
                    className="btn-primary flex items-center gap-2"
                >
                    <Plus size={20} />
                    Create Note
                </button>
            </div>

            <div className="flex gap-4 items-center">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                    <input
                        type="text"
                        placeholder="Search notes by title or subject..."
                        className="w-full pl-10 pr-4 py-2 border rounded-xl focus:ring-primary focus:border-primary shadow-sm"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>
            </div>

            {showForm && (
                <div className="glass-card p-6 animate-in slide-in-from-top duration-300">
                    <h3 className="text-xl font-bold mb-4">New Note</h3>
                    <form onSubmit={handleCreate} className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <input
                                type="text" placeholder="Note Title" required
                                className="p-2 border rounded-lg"
                                value={formData.title} onChange={e => setFormData({ ...formData, title: e.target.value })}
                            />
                            <input
                                type="text" placeholder="Subject" required
                                className="p-2 border rounded-lg"
                                value={formData.subject} onChange={e => setFormData({ ...formData, subject: e.target.value })}
                            />
                        </div>
                        <textarea
                            placeholder="Start typing your note here..." required
                            className="w-full p-2 border rounded-lg h-32"
                            value={formData.content} onChange={e => setFormData({ ...formData, content: e.target.value })}
                        />
                        <div className="flex justify-end gap-3">
                            <button type="button" onClick={() => setShowForm(false)} className="px-4 py-2 text-gray-600">Cancel</button>
                            <button type="submit" className="btn-primary">Save Note</button>
                        </div>
                    </form>
                </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredNotes.length === 0 ? (
                    <div className="col-span-full py-20 text-center text-gray-500">
                        {search ? 'No notes match your search.' : 'No notes yet. Start by creating one!'}
                    </div>
                ) : (
                    filteredNotes.map((note) => (
                        <div key={note._id} className="glass-card p-6 flex flex-col hover:shadow-md transition-all">
                            <div className="flex justify-between items-start mb-4">
                                <div className="p-2 bg-indigo-50 text-primary rounded-lg">
                                    <FileText size={20} />
                                </div>
                                <div className="flex gap-2">
                                    <button
                                        onClick={() => toggleShare(note._id, note.isShared)}
                                        className={`p-1 rounded transition-colors ${note.isShared ? 'text-primary bg-indigo-50 font-bold' : 'text-gray-300 hover:text-primary'}`}
                                        title={note.isShared ? "Shared" : "Share"}
                                    >
                                        <Share2 size={18} />
                                    </button>
                                    <button onClick={() => handleDelete(note._id)} className="text-gray-400 hover:text-red-500">
                                        <Trash2 size={18} />
                                    </button>
                                </div>
                            </div>
                            <h4 className="text-lg font-bold mb-1">{note.title}</h4>
                            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">{note.subject}</p>
                            <p className="text-gray-600 text-sm line-clamp-3 mb-4 flex-1">
                                {note.content}
                            </p>
                            <div className="text-xs text-gray-400 pt-4 border-t border-gray-100">
                                Created on {new Date(note.createdAt).toLocaleDateString()}
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default Notes;
