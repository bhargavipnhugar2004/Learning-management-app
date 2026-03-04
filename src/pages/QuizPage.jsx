import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Timer,
    ChevronRight,
    ChevronLeft,
    CheckCircle2,
    Circle,
    HelpCircle,
    AlertCircle,
    Trophy,
    RotateCcw,
    ArrowRight
} from 'lucide-react';
import { Link } from 'react-router-dom';
import Card from '../components/Card';
import Button from '../components/Button';

const QuizPage = () => {
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [selectedOption, setSelectedOption] = useState(null);
    const [isFinished, setIsFinished] = useState(false);
    const [score, setScore] = useState(0);

    const questions = [
        {
            question: "Which of the following is NOT a core principle of UX design?",
            options: ["Usability", "Accessibility", "Aesthetics only", "Information Architecture"],
            answer: 2
        },
        {
            question: "What does 'User Persona' represent in design?",
            options: ["A real individual user", "A fictional character representing a user type", "The CEO of the company", "A programming object"],
            answer: 1
        },
        {
            question: "Which stage comes first in a typical Design Thinking process?",
            options: ["Ideate", "Prototype", "Empathize", "Define"],
            answer: 2
        },
    ];

    const handleNext = () => {
        if (selectedOption === questions[currentQuestion].answer) {
            setScore(score + 1);
        }

        if (currentQuestion < questions.length - 1) {
            setCurrentQuestion(currentQuestion + 1);
            setSelectedOption(null);
        } else {
            setIsFinished(true);
        }
    };

    if (isFinished) {
        return (
            <div className="min-h-[80vh] flex items-center justify-center p-8">
                <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
                    <Card className="max-w-xl w-full p-12 text-center space-y-8 shadow-2xl shadow-primary-500/10" hover={false}>
                        <div className="w-24 h-24 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center mx-auto mb-4 animate-bounce">
                            <Trophy size={48} />
                        </div>
                        <div>
                            <h2 className="text-4xl font-black text-slate-900 mb-2">Quiz Completed!</h2>
                            <p className="text-slate-500 font-medium">You've successfully finished the UI/UX Mastery Assessment.</p>
                        </div>

                        <div className="bg-slate-50 rounded-[2.5rem] p-10 border border-slate-100">
                            <div className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-2">Your Final Score</div>
                            <div className="text-6xl font-black text-primary-600">
                                {Math.round((score / questions.length) * 100)}%
                            </div>
                            <p className="mt-4 text-slate-600 font-bold">
                                {score} out of {questions.length} correct
                            </p>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <Button variant="secondary" className="h-14 font-bold border-slate-200" onClick={() => {
                                setIsFinished(false);
                                setCurrentQuestion(0);
                                setSelectedOption(null);
                                setScore(0);
                            }}>
                                <RotateCcw size={18} /> Retake Quiz
                            </Button>
                            <Link to="/courses">
                                <Button className="w-full h-14 font-bold">
                                    Next Course <ArrowRight size={18} />
                                </Button>
                            </Link>
                        </div>
                    </Card>
                </motion.div>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto space-y-10">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="space-y-2">
                    <div className="flex items-center gap-2 text-primary-600 font-bold text-sm uppercase tracking-widest">
                        <HelpCircle size={16} /> Module Assessment
                    </div>
                    <h1 className="text-3xl font-black text-slate-900 tracking-tight">Level 1: Fundamentals Quiz</h1>
                </div>

                <div className="flex items-center gap-4 bg-white px-6 py-3 rounded-2xl border border-slate-100 shadow-sm">
                    <Timer className="text-primary-500" size={20} />
                    <span className="font-black text-slate-700">14:24</span>
                </div>
            </div>

            {/* Progress Bar */}
            <div className="space-y-4">
                <div className="flex justify-between text-xs font-bold text-slate-400 uppercase tracking-widest">
                    <span>Question {currentQuestion + 1} of {questions.length}</span>
                    <span>{Math.round(((currentQuestion + 1) / questions.length) * 100)}% Complete</span>
                </div>
                <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                    <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
                        className="h-full bg-primary-500 rounded-full"
                    />
                </div>
            </div>

            {/* Question Card */}
            <AnimatePresence mode="wait">
                <motion.div
                    key={currentQuestion}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                >
                    <Card className="p-8 md:p-12 shadow-xl shadow-slate-200/50" hover={false}>
                        <p className="text-2xl font-bold text-slate-900 leading-relaxed mb-10">
                            {questions[currentQuestion].question}
                        </p>

                        <div className="grid gap-4">
                            {questions[currentQuestion].options.map((option, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => setSelectedOption(idx)}
                                    className={`
                    flex items-center justify-between p-6 rounded-[1.5rem] border-2 transition-all text-left group
                    ${selectedOption === idx
                                            ? 'bg-primary-50 border-primary-500'
                                            : 'bg-white border-slate-100 hover:border-primary-200 hover:bg-primary-50/10'}
                  `}
                                >
                                    <span className={`text-lg font-bold ${selectedOption === idx ? 'text-primary-700' : 'text-slate-600 font-semibold'}`}>
                                        {option}
                                    </span>
                                    <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all ${selectedOption === idx ? 'bg-primary-500 border-primary-500 text-white shadow-lg shadow-primary-500/20' : 'border-slate-200'}`}>
                                        {selectedOption === idx && <CheckCircle2 size={18} />}
                                    </div>
                                </button>
                            ))}
                        </div>
                    </Card>
                </motion.div>
            </AnimatePresence>

            <div className="flex items-center justify-between pt-4">
                <Button
                    variant="secondary"
                    className="px-8 border-slate-200 font-bold"
                    disabled={currentQuestion === 0}
                    onClick={() => setCurrentQuestion(currentQuestion - 1)}
                >
                    <ChevronLeft size={20} /> Previous
                </Button>

                <div className="flex items-center gap-3 text-slate-400 font-medium text-sm italic">
                    <AlertCircle size={16} /> Auto-saving progress...
                </div>

                <Button
                    className="px-12 font-bold shadow-xl shadow-primary-500/20"
                    disabled={selectedOption === null}
                    onClick={handleNext}
                >
                    {currentQuestion === questions.length - 1 ? 'Finish Quiz' : 'Next Question'} <ChevronRight size={20} />
                </Button>
            </div>
        </div>
    );
};

export default QuizPage;
