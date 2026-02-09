import React, { useState, useEffect } from 'react';
import { Share2, MessageSquare, User, FileText, CheckSquare } from 'lucide-react';
import api from '../api';

const Shared = () => {
    const [sharedData, setSharedData] = useState({ tasks: [], notes: [] });
    const [loading, setLoading] = useState(true);
    const [comments, setComments] = useState({});
    const [newComment, setNewComment] = useState({ targetId: '', text: '' });
    const user = JSON.parse(localStorage.getItem('user') || '{}');

    useEffect(() => {
        fetchShared();
    }, []);

    const fetchShared = async () => {
        try {
            const res = await api.get('/shared');
            setSharedData(res.data);
            setLoading(false);
        } catch (err) {
            console.error(err);
            setLoading(false);
        }
    };

    const loadComments = async (targetId) => {
        try {
            const res = await api.get(`/shared/comments/${targetId}`);
            setComments(prev => ({ ...prev, [targetId]: res.data }));
        } catch (err) {
            console.error(err);
        }
    };

    const handleComment = async (e, targetId) => {
        e.preventDefault();
        if (!newComment.text.trim()) return;
        try {
            const res = await api.post('/shared/comment', {
                targetId,
                text: newComment.text,
                userName: user.name
            });
            setComments(prev => ({ ...prev, [targetId]: [res.data, ...(prev[targetId] || [])] }));
            setNewComment({ targetId: '', text: '' });
        } catch (err) {
            console.error(err);
        }
    };

    if (loading) return <div className="text-center p-10">Loading shared items...</div>;

    return (
        <div className="space-y-8">
            <header>
                <h2 className="text-3xl font-bold text-gray-800">Shared Hub</h2>
                <p className="text-gray-500">Collaborate with your peers on tasks and notes.</p>
            </header>

            <section>
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                    <CheckSquare className="text-primary" /> Shared Tasks
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {sharedData.tasks.length === 0 ? <p className="text-gray-400 italic">No tasks shared yet.</p> :
                        sharedData.tasks.map(task => (
                            <SharedCard key={task._id} item={task} type="task" user={user} comments={comments[task._id] || []}
                                onLoadComments={() => loadComments(task._id)}
                                onCommentChange={(text) => setNewComment({ targetId: task._id, text })}
                                onCommentSubmit={(e) => handleComment(e, task._id)}
                                commentText={newComment.targetId === task._id ? newComment.text : ''}
                            />
                        ))
                    }
                </div>
            </section>

            <section>
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                    <FileText className="text-secondary" /> Shared Notes
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {sharedData.notes.length === 0 ? <p className="text-gray-400 italic">No notes shared yet.</p> :
                        sharedData.notes.map(note => (
                            <SharedCard key={note._id} item={note} type="note" user={user} comments={comments[note._id] || []}
                                onLoadComments={() => loadComments(note._id)}
                                onCommentChange={(text) => setNewComment({ targetId: note._id, text })}
                                onCommentSubmit={(e) => handleComment(e, note._id)}
                                commentText={newComment.targetId === note._id ? newComment.text : ''}
                            />
                        ))
                    }
                </div>
            </section>
        </div>
    );
};

const SharedCard = ({ item, type, user, comments, onLoadComments, onCommentChange, onCommentSubmit, commentText }) => {
    const [showComments, setShowComments] = useState(false);

    const toggleComments = () => {
        if (!showComments) onLoadComments();
        setShowComments(!showComments);
    };

    return (
        <div className="glass-card p-6 h-fit">
            <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-2">
                    <User className="text-gray-400" size={16} />
                    <span className="text-sm font-semibold text-gray-600">{item.user?.name || 'Unknown'}</span>
                </div>
                <span className="text-xs bg-gray-100 text-gray-500 px-2 py-1 rounded capitalize">{type}</span>
            </div>
            <h4 className="text-lg font-bold mb-2">{item.title}</h4>
            {type === 'note' && <p className="text-sm text-gray-600 line-clamp-2 mb-4">{item.content}</p>}

            <div className="pt-4 border-t border-gray-100 flex justify-between items-center">
                <button
                    onClick={toggleComments}
                    className="flex items-center gap-2 text-sm text-primary font-medium hover:underline"
                >
                    <MessageSquare size={16} />
                    {showComments ? 'Hide Comments' : 'View Comments'}
                </button>
                <Share2 size={16} className="text-gray-300" />
            </div>

            {showComments && (
                <div className="mt-4 space-y-4 animate-in slide-in-from-top-2">
                    <div className="space-y-3 max-h-40 overflow-y-auto pr-2">
                        {comments.map((c, i) => (
                            <div key={i} className="bg-gray-50 p-3 rounded-lg text-sm">
                                <p className="font-bold text-gray-700">{c.userName}</p>
                                <p className="text-gray-600">{c.text}</p>
                            </div>
                        ))}
                        {comments.length === 0 && <p className="text-xs text-center text-gray-400 py-2">No comments yet.</p>}
                    </div>
                    <form onSubmit={onCommentSubmit} className="flex gap-2">
                        <input
                            type="text"
                            placeholder="Add a comment..."
                            className="flex-1 text-sm border rounded-lg px-3 py-2 outline-none focus:border-primary"
                            value={commentText}
                            onChange={(e) => onCommentChange(e.target.value)}
                        />
                        <button type="submit" className="p-2 bg-primary text-white rounded-lg hover:bg-opacity-90">
                            <MessageSquare size={16} />
                        </button>
                    </form>
                </div>
            )}
        </div>
    );
};

export default Shared;
