const delay = (ms) => new Promise(res => setTimeout(res, ms));

const getStorage = (key, defaultVal = []) => {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : defaultVal;
};

const setStorage = (key, data) => {
    localStorage.setItem(key, JSON.stringify(data));
};

const mockApi = {
    post: async (path, data) => {
        await delay(300);
        if (path === '/auth/signup' || path === '/auth/login') {
            const user = { id: Date.now(), name: data.name || 'User', role: data.role || 'student', email: data.email };
            return { data: { token: 'mock-token', user } };
        }

        const key = path.split('/')[1]; // e.g., 'tasks', 'notes'
        const items = getStorage(key);
        const newItem = { ...data, _id: Date.now().toString(), createdAt: new Date().toISOString() };
        setStorage(key, [newItem, ...items]);
        return { data: newItem };
    },

    get: async (path) => {
        await delay(300);
        const key = path.split('/')[1];

        if (path === '/shared') {
            return {
                data: {
                    tasks: getStorage('tasks').filter(t => t.isShared),
                    notes: getStorage('notes').filter(n => n.isShared)
                }
            };
        }

        if (path.includes('/shared/comments/')) {
            const targetId = path.split('/').pop();
            const allComments = getStorage('comments');
            return { data: allComments.filter(c => c.targetId === targetId) };
        }

        return { data: getStorage(key) };
    },

    put: async (path, data) => {
        await delay(300);
        const parts = path.split('/');
        const key = parts[1];
        const id = parts[2];
        const items = getStorage(key);
        const updatedItems = items.map(item => item._id === id ? { ...item, ...data } : item);
        setStorage(key, updatedItems);
        return { data: updatedItems.find(item => item._id === id) };
    },

    delete: async (path) => {
        await delay(300);
        const parts = path.split('/');
        const key = parts[1];
        const id = parts[2];
        const items = getStorage(key);
        setStorage(key, items.filter(item => item._id !== id));
        return { data: { msg: 'Deleted' } };
    }
};

export default mockApi;
