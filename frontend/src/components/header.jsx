import React from 'react';
import { BiHome, BiHelpCircle, BiUser } from 'react-icons/bi';
import './header.css';

function Header() {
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
          <button className="header-btn user-btn" title="Perfil">
            <BiUser size={24} />
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;
