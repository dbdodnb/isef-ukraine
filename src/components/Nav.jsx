import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';

// Хаб проєктів — окремий сайт на піддомені
const HUB_URL = 'https://hub.isef-ukraine.com';

const HubArrow = () => (
  <svg className="nav__hub-icon" viewBox="0 0 24 24" aria-hidden="true">
    <path fill="currentColor" d="M7 17.6 15.6 9H9V7h10v10h-2v-6.6L8.4 19z" />
  </svg>
);

const Nav = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <div className="padding">
      <nav className="nav">
      <div className="logo">
        <NavLink to="/" className="nav__logo" onClick={closeMenu}></NavLink>
      </div>

      {/* Десктопне меню */}
      <div className="links">
        <ul>
          <li><NavLink to="/" end className={({ isActive }) => isActive ? "active" : ""}>Головна</NavLink></li>
          <li><NavLink to="/categories" className={({ isActive }) => isActive ? "active" : ""}>Категорії</NavLink></li>
          <li><NavLink to="/participants" className={({ isActive }) => isActive ? "active" : ""}>Учасникам</NavLink></li>
          <li><a href={HUB_URL} className="nav__hub">Хаб проєктів <HubArrow /></a></li>
        </ul>
      </div>

      {/* Кнопка Бургер */}
      <div 
        className={`burger-menu ${isMenuOpen ? 'open' : ''}`} 
        onClick={toggleMenu}
      >
        <span></span>
        <span></span>
        <span></span>
      </div>

      {/* Мобільне меню */}
      <div className={`mobile-menu ${isMenuOpen ? 'active' : ''}`}>
        <ul>
          <li><NavLink to="/" end className={({ isActive }) => isActive ? "active" : ""} onClick={closeMenu}>Головна</NavLink></li>
          <li><NavLink to="/categories" className={({ isActive }) => isActive ? "active" : ""} onClick={closeMenu}>Категорії</NavLink></li>
          <li><NavLink to="/participants" className={({ isActive }) => isActive ? "active" : ""} onClick={closeMenu}>Учасникам</NavLink></li>
          <li><a href={HUB_URL} className="nav__hub" onClick={closeMenu}>Хаб проєктів <HubArrow /></a></li>
        </ul>
      </div>
    </nav>
    </div>
  );
};

export default Nav;