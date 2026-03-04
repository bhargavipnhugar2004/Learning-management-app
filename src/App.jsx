import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import DashboardLayout from './components/DashboardLayout';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import Dashboard from './pages/Dashboard';
import CourseListing from './pages/CourseListing';
import CourseDetails from './pages/CourseDetails';
import VideoPlayer from './pages/VideoPlayer';
import QuizPage from './pages/QuizPage';
import AdminPanel from './pages/AdminPanel';

function App() {
  return (
    <Router>
      <Routes>
        {/* Auth Routes */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        {/* Learning Pages - No Sidebar Layout (Full Screen) */}
        <Route path="/player" element={<VideoPlayer />} />

        {/* Dashboard Routes with Layout */}
        <Route path="/" element={
          <DashboardLayout>
            <Dashboard />
          </DashboardLayout>
        } />
        <Route path="/courses" element={
          <DashboardLayout>
            <CourseListing />
          </DashboardLayout>
        } />
        <Route path="/courses/:id" element={
          <DashboardLayout>
            <CourseDetails />
          </DashboardLayout>
        } />
        <Route path="/quizzes" element={
          <DashboardLayout>
            <QuizPage />
          </DashboardLayout>
        } />
        <Route path="/admin" element={
          <DashboardLayout>
            <AdminPanel />
          </DashboardLayout>
        } />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
