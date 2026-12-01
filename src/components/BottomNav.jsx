import { NavLink } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Home, BookOpen, Users, Gamepad2, Menu } from 'lucide-react';
import './BottomNav.css';

export default function BottomNav() {
  const { setMobileMenuOpen } = useApp();

  return (
    <div className="bottom-nav hide-desktop">
      <NavLink to="/" end className={({ isActive }) => `bottom-nav-item ${isActive ? 'active' : ''}`}>
        <Home size={24} />
        <span>Home</span>
      </NavLink>
      
      <NavLink to="/lessons" className={({ isActive }) => `bottom-nav-item ${isActive ? 'active' : ''}`}>
        <BookOpen size={24} />
        <span>Lessons</span>
      </NavLink>
      
      <NavLink to="/student" className={({ isActive }) => `bottom-nav-item ${isActive ? 'active' : ''}`}>
        <Users size={24} />
        <span>Students</span>
      </NavLink>
      
      <NavLink to="/games" className={({ isActive }) => `bottom-nav-item ${isActive ? 'active' : ''}`}>
        <Gamepad2 size={24} />
        <span>Games</span>
      </NavLink>
      
      <button className="bottom-nav-item" onClick={() => setMobileMenuOpen(true)}>
        <Menu size={24} />
        <span>More</span>
      </button>
    </div>
  );
}
