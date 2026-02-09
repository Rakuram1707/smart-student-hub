import React, { useState, useEffect } from 'react';
import { Gamepad2, Trophy, Clock, ChevronRight, CheckCircle2, XCircle } from 'lucide-react';
import api from '../api';

const Quizzes = () => {
    const [quizzes, setQuizzes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeQuiz, setActiveQuiz] = useState(null);
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [score, setScore] = useState(0);
    const [showResult, setShowResult] = useState(false);
    const [selectedOption, setSelectedOption] = useState(null);

    useEffect(() => {
        fetchQuizzes();
    }, []);

    const fetchQuizzes = async () => {
        try {
            const res = await api.get('/quizzes');
            // If no quizzes in DB, let's inject some mock data for demo
            if (res.data.length === 0) {
                setQuizzes([
                    {
                        _id: 'sample1',
                        title: 'Cell Biology Basics',
                        subject: 'Biology',
                        questions: [
                            { questionText: 'What is the powerhouse of the cell?', options: ['Nucleus', 'Mitochondria', 'Ribosome', 'Golgi Apparatus'], correctAnswer: 1 },
                            { questionText: 'Which organelle is responsible for photosynthesis?', options: ['Mitochondria', 'Chloroplast', 'Lysosome', 'Vacuole'], correctAnswer: 1 },
                            { questionText: 'What is the basic unit of life?', options: ['Atom', 'Molecule', 'Cell', 'Organ'], correctAnswer: 2 }
                        ]
                    },
                    {
                        _id: 'sample2',
                        title: 'Newtonian Mechanics',
                        subject: 'Physics',
                        questions: [
                            { questionText: 'What is Newton\'s first law often called?', options: ['Law of Action-Reaction', 'Law of Inertia', 'Law of Gravity', 'Law of Acceleration'], correctAnswer: 1 },
                            { questionText: 'What is the SI unit of force?', options: ['Joule', 'Pascal', 'Newton', 'Watt'], correctAnswer: 2 }
                        ]
                    }
                ]);
            } else {
                setQuizzes(res.data);
            }
            setLoading(false);
        } catch (err) {
            console.error(err);
            setLoading(false);
        }
    };

    const startQuiz = (quiz) => {
        setActiveQuiz(quiz);
        setCurrentQuestion(0);
        setScore(0);
        setShowResult(false);
        setSelectedOption(null);
    };

    const handleOptionSelect = (idx) => {
        if (selectedOption !== null) return;
        setSelectedOption(idx);
        if (idx === activeQuiz.questions[currentQuestion].correctAnswer) {
            setScore(score + 1);
        }

        setTimeout(() => {
            if (currentQuestion + 1 < activeQuiz.questions.length) {
                setCurrentQuestion(currentQuestion + 1);
                setSelectedOption(null);
            } else {
                setShowResult(true);
            }
        }, 1000);
    };

    if (loading) return <div className="text-center p-10">Loading quizzes...</div>;

    if (activeQuiz && !showResult) {
        const q = activeQuiz.questions[currentQuestion];
        return (
            <div className="max-w-2xl mx-auto animate-in fade-in zoom-in duration-300">
                <div className="mb-6 flex justify-between items-center">
                    <div>
                        <h3 className="text-2xl font-bold">{activeQuiz.title}</h3>
                        <p className="text-gray-500">Question {currentQuestion + 1} of {activeQuiz.questions.length}</p>
                    </div>
                    <button onClick={() => setActiveQuiz(null)} className="text-gray-400 hover:text-gray-600">Quit</button>
                </div>
                <div className="glass-card p-8">
                    <h4 className="text-xl font-semibold mb-8">{q.questionText}</h4>
                    <div className="space-y-4">
                        {q.options.map((opt, idx) => (
                            <button
                                key={idx}
                                onClick={() => handleOptionSelect(idx)}
                                disabled={selectedOption !== null}
                                className={`w-full text-left p-4 rounded-xl border-2 transition-all ${selectedOption === idx
                                        ? (idx === q.correctAnswer ? 'border-emerald-500 bg-emerald-50 text-emerald-700' : 'border-red-500 bg-red-50 text-red-700')
                                        : (selectedOption !== null && idx === q.correctAnswer ? 'border-emerald-500 bg-emerald-50 text-emerald-700' : 'border-gray-100 hover:border-primary hover:bg-indigo-50')
                                    }`}
                            >
                                <div className="flex items-center justify-between">
                                    <span>{opt}</span>
                                    {selectedOption === idx && (
                                        idx === q.correctAnswer ? <CheckCircle2 size={20} /> : <XCircle size={20} />
                                    )}
                                </div>
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        );
    }

    if (showResult) {
        return (
            <div className="max-w-md mx-auto text-center animate-in zoom-in duration-500">
                <div className="glass-card p-10">
                    <Trophy className="mx-auto text-amber-500 mb-6" size={64} />
                    <h3 className="text-3xl font-bold mb-2">Quiz Completed!</h3>
                    <p className="text-gray-500 mb-8">You scored {score} out of {activeQuiz.questions.length}</p>
                    <div className="text-6xl font-black text-primary mb-10">
                        {Math.round((score / activeQuiz.questions.length) * 100)}%
                    </div>
                    <button
                        onClick={() => setActiveQuiz(null)}
                        className="w-full btn-primary"
                    >
                        Back to Quizzes
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <header>
                <h2 className="text-3xl font-bold text-gray-800">Quizzes</h2>
                <p className="text-gray-500">Test your knowledge and track your progress.</p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {quizzes.map((quiz) => (
                    <div key={quiz._id} className="glass-card p-6 border-t-4 border-primary">
                        <div className="flex justify-between items-start mb-4">
                            <span className="bg-indigo-50 text-primary px-3 py-1 rounded-full text-xs font-bold uppercase">
                                {quiz.subject}
                            </span>
                            <Gamepad2 className="text-gray-300" size={24} />
                        </div>
                        <h4 className="text-xl font-bold mb-2">{quiz.title}</h4>
                        <p className="text-sm text-gray-500 mb-6">{quiz.questions.length} Questions • 5 mins</p>
                        <button
                            onClick={() => startQuiz(quiz)}
                            className="w-full flex items-center justify-center gap-2 py-3 bg-gray-50 text-primary font-bold rounded-xl hover:bg-primary hover:text-white transition-all"
                        >
                            Start Quiz
                            <ChevronRight size={18} />
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Quizzes;
