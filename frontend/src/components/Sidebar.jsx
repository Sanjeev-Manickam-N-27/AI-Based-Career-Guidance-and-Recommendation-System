import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Sidebar = () => {
  const { logout } = useAuth();

  return (
    <aside className="sidebar glass-card">
      <div className="sidebar-header">
        <h2>AI Career</h2>
      </div>
      
      <nav className="sidebar-nav">
        <NavLink to="/dashboard_student" end className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
          <i className="fa-solid fa-house"></i> Dashboard
        </NavLink>
        <NavLink to="/dashboard_student/career-result" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
          <i className="fa-solid fa-user-astronaut"></i> Career Result
        </NavLink>
        <NavLink to="/dashboard_student/skill-gap" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
          <i className="fa-solid fa-arrow-trend-up"></i> Skill Gap
        </NavLink>
        <NavLink to="/dashboard_student/roadmap" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
          <i className="fa-solid fa-map-location-dot"></i> Roadmap
        </NavLink>
        <NavLink to="/dashboard_student/courses" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
          <i className="fa-solid fa-graduation-cap"></i> Courses
        </NavLink>
        <NavLink to="/dashboard_student/projects" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
          <i className="fa-solid fa-folder-open"></i> My Projects
        </NavLink>
        <NavLink to="/dashboard_student/analytics" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
          <i className="fa-solid fa-chart-simple"></i> Graph Analytics
        </NavLink>
        <NavLink to="/dashboard_student/daily-tips" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
          <i className="fa-solid fa-calendar-day"></i> Daily Tips
        </NavLink>
        <NavLink to="/dashboard_student/skill-test" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
          <i className="fa-solid fa-brain"></i> Skill Test
        </NavLink>
        <NavLink to="/dashboard_student/profile" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
          <i className="fa-solid fa-user"></i> Profile
        </NavLink>
      </nav>

      <div className="sidebar-footer">
        <button className="btn-secondary full-width" onClick={logout}>
          <i className="fa-solid fa-sign-out-alt"></i> Logout
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
