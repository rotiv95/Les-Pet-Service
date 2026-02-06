import React, { useState } from 'react';
import { BiHome, BiHelpCircle, BiUser } from 'react-icons/bi';
import './header.css';

function Header() {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  const handleMenuClick = (action) => {
    console.log(`Clicou em: ${action}`);
    setIsDropdownOpen(false);
    // Aqui pode adicionar a lógica para cada ação
  };

  return (
    <header className="header">
      <div className="header-container">
        <div className="header-left">
          <button className="header-btn home-btn" title="Página Inicial">
            <BiHome size={24} />
          </button>
        </div>

        <div className="header-right">
          <button className="header-btn help-btn" title="Ajuda">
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
                  onClick={() => handleMenuClick('Meu Perfil')}
                >
                  Meu Perfil
                </button>
                <button 
                  className="dropdown-item"
                  onClick={() => handleMenuClick('Antigas Atividades')}
                >
                  Antigas Atividades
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