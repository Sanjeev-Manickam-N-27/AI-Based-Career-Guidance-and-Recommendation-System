import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import Login from './pages/Login';
import Register from './pages/Register';
import StudentDashboard from './pages/StudentDashboard';
import ParentDashboard from './pages/ParentDashboard';
import CareerTest from './pages/CareerTest';
import Result from './pages/Result';
import Welcome from './pages/Welcome';

// Dashboard Sub-pages
import DashboardOverview from './pages/DashboardOverview';
import CareerResultPage from './pages/CareerResultPage';
import SkillGapPage from './pages/SkillGapPage';
import RoadmapPage from './pages/RoadmapPage';
import CoursesPage from './pages/CoursesPage';
import SimulationPage from './pages/SimulationPage';
import ProfilePage from './pages/ProfilePage';
import GraphAnalyticsPage from './pages/GraphAnalyticsPage';
import DailyTipsPage from './pages/DailyTipsPage';
import SkillTestPage from './pages/SkillTestPage';
import ProjectsPage from './pages/ProjectsPage';

const ProtectedRoute = ({ children, allowedRole }) => {
  const { user, loading } = useAuth();
  if (loading) return <div>Loading...</div>;
  if (!user) return <Navigate to="/login" />;
  if (allowedRole && user.role !== allowedRole) {
    return <Navigate to={user.role === 'student' ? '/dashboard_student' : '/dashboard_parent'} />;
  }
  return children;
};

const AppRoutes = () => {
  const { user, loading } = useAuth();
  if (loading) return <div>Loading...</div>;

  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={user ? <Navigate to={user.role === 'student' ? '/dashboard_student' : '/dashboard_parent'} /> : <Welcome />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        
        <Route path="/dashboard_student" element={
          <ProtectedRoute allowedRole="student">
            <StudentDashboard />
          </ProtectedRoute>
        }>
          <Route index element={<DashboardOverview />} />
          <Route path="career-result" element={<CareerResultPage />} />
          <Route path="skill-gap" element={<SkillGapPage />} />
          <Route path="roadmap" element={<RoadmapPage />} />
          <Route path="courses" element={<CoursesPage />} />
          <Route path="projects" element={<ProjectsPage />} />
          <Route path="simulation" element={<SimulationPage />} />
          <Route path="analytics" element={<GraphAnalyticsPage />} />
          <Route path="daily-tips" element={<DailyTipsPage />} />
          <Route path="skill-test" element={<SkillTestPage />} />
          <Route path="profile" element={<ProfilePage />} />
        </Route>
        
        <Route path="/dashboard_parent" element={
          <ProtectedRoute allowedRole="parent">
            <ParentDashboard />
          </ProtectedRoute>
        } />
        
        <Route path="/test" element={
          <ProtectedRoute allowedRole="student">
            <CareerTest />
          </ProtectedRoute>
        } />
        
        <Route path="/result/:id" element={
          <ProtectedRoute>
            <Result />
          </ProtectedRoute>
        } />
      </Routes>
    </>
  );
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <AppRoutes />
      </Router>
    </AuthProvider>
  );
}

export default App;
