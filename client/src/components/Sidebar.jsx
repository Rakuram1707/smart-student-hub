import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
    LayoutDashboard,
    CheckSquare,
    BookOpen,
    FileText,
    Gamepad2,
    Share2,
    LogOut
} from 'lucide-react';

const Sidebar = () => {
    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem('user') || '{}');

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/login');
    };

    const navItems = [
        { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
        { name: 'Tasks', path: '/tasks', icon: CheckSquare },
        { name: 'Notes', path: '/notes', icon: BookOpen },
        { name: 'Resources', path: '/resources', icon: FileText },
        { name: 'Quizzes', path: '/quizzes', icon: Gamepad2 },
        { name: 'Shared', path: '/shared', icon: Share2 },
    ];

    return (
        <div className="w-64 bg-white border-r border-gray-200 flex flex-col h-screen sticky top-0">
            <div className="p-6">
                <h1 className="text-2xl font-bold text-primary">SmartStudy</h1>
            </div>
            <nav className="flex-1 px-4 space-y-2">
                {navItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) =>
                            `flex items-center space-x-3 p-3 rounded-lg transition-colors ${isActive ? 'bg-primary text-white' : 'text-gray-600 hover:bg-gray-100'
                            }`
                        }
                    >
                        <item.icon size={20} />
                        <span className="font-medium">{item.name}</span>
                    </NavLink>
                ))}
            </nav>
            <div className="p-4 border-t border-gray-200">
                <div className="flex items-center space-x-3 mb-4 px-2">
                    <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white font-bold">
                        {user.name?.charAt(0) || 'U'}
                    </div>
                    <div>
                        <p className="text-sm font-semibold">{user.name || 'User'}</p>
                        <p className="text-xs text-gray-500 capitalize">{user.role || 'Role'}</p>
                    </div>
                </div>
                <button
                    onClick={handleLogout}
                    className="w-full flex items-center space-x-3 p-3 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                >
                    <LogOut size={20} />
                    <span className="font-medium">Logout</span>
                </button>
            </div>
        </div>
    );
};

export default Sidebar;
