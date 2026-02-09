import React from 'react'
import { Routes, Route } from 'react-router-dom'

import Login from './pages/Login'
import Signup from './pages/Signup'

import Dashboard from './pages/Dashboard'
import Layout from './components/Layout'

import Tasks from './pages/Tasks'
import Notes from './pages/Notes'
import Resources from './pages/Resources'
import Quizzes from './pages/Quizzes'
import Shared from './pages/Shared'

function App() {
    return (
        <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/dashboard" element={<Layout><Dashboard /></Layout>} />
            <Route path="/tasks" element={<Layout><Tasks /></Layout>} />
            <Route path="/notes" element={<Layout><Notes /></Layout>} />
            <Route path="/resources" element={<Layout><Resources /></Layout>} />
            <Route path="/quizzes" element={<Layout><Quizzes /></Layout>} />
            <Route path="/shared" element={<Layout><Shared /></Layout>} />
        </Routes>
    )
}

export default App
