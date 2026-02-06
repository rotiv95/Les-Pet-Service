import React, { useState } from 'react';
import { BiHome, BiHelpCircle, BiUser } from 'react-icons/bi';
import './header.css';
import { useNavigate } from 'react-router-dom';

function Header() {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const navigate = useNavigate();

  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  const handleMenuClick = (action) => {
    console.log(`Clicou em: ${action}`);
    setIsDropdownOpen(false);
  };

  const handleHelpClick = () => {
    navigate('/help');
  };

  const handleHomeClick = () => {
    navigate('/');
  };

  return (
    <header className="header">
      <div className="header-container">
        <div className="header-left">
          <button className="header-btn home-btn"
           title="Página Inicial"
            onClick={handleHomeClick}
          >
            <BiHome size={24} />
          </button>
        </div>

        <div className="header-right">
          <button className="header-btn help-btn" 
          title="Ajuda"
          onClick={handleHelpClick}>
            <BiHelpCircle size={24} />
          </button>
          <div className="user-menu-container">
            <button 
              className="header-btn user-btn" 
              title="Perfil"
              onClick={toggleDropdown}
            >
              <BiUser size={24} />
            </button>
            {isDropdownOpen && (
              <div className="dropdown-menu">
                <button 
                  className="dropdown-item"
                  onClick={() => handleMenuClick('Profile')}
                >
                  Profile
                </button>
                <button 
                  className="dropdown-item"
                  onClick={() => handleMenuClick('Old bookings')}
                >
                  Old bookings
                </button>
                <button 
                  className="dropdown-item logout"
                  onClick={() => handleMenuClick('Logout')}
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;