import React, { useState, useEffect } from 'react';
import { BiHome, BiHelpCircle, BiUser, BiLogInCircle, BiUserPlus } from 'react-icons/bi';
import { useNavigate } from 'react-router-dom';
import './header.css';

function Header() {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    // Verificar se o utilizador está logado
    const loggedInUser = localStorage.getItem('user');
    if (loggedInUser) {
      setUser(JSON.parse(loggedInUser));
    }
  }, []);

  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  const handleMenuClick = (action) => {
    setIsDropdownOpen(false);
    if (action === 'Logout') {
      localStorage.removeItem('user');
      setUser(null);
      navigate('/');
    } else if (action === 'Meu Perfil') {
      navigate('/profile'); // Perfil a implementar brevemente
    } else if (action === 'Painel de Administração') {
      navigate('/admin');
    } else {
      console.log(`Clicou em: ${action}`);
    }
  };

  const roleText = {
    'Client': 'Cliente',
    'Partner': 'Parceiro',
    'Staff': 'Admin'
  };

  return (
    <header className="header">
      <div className="header-container">
        <div className="header-left">
          <button className="header-btn home-btn" title="Página Inicial" onClick={() => navigate('/')}>
            <BiHome size={24} />
          </button>

          {!user && (
            <div className="auth-buttons-header" style={{ display: 'flex', alignItems: 'center', marginLeft: '20px' }}>
              <button
                className="header-btn login-btn"
                title="Entrar"
                onClick={() => navigate('/login')}
                style={{ display: 'flex', alignItems: 'center', border: '1px solid #2c3e50', background: 'transparent', cursor: 'pointer', color: '#2c3e50', borderRadius: '8px', padding: '8px 15px' }}
              >
                <BiLogInCircle size={20} style={{ marginRight: '5px' }} />
                <span style={{ fontSize: '14px', fontWeight: 'bold' }}>Entrar</span>
              </button>
              <button
                className="header-btn register-btn"
                title="Registar"
                onClick={() => navigate('/register')}
                style={{ display: 'flex', alignItems: 'center', marginLeft: '10px', backgroundColor: '#2c3e50', color: 'white', padding: '8px 15px', borderRadius: '8px', border: 'none', cursor: 'pointer', fontWeight: 'bold' }}
              >
                <BiUserPlus size={20} style={{ marginRight: '5px' }} />
                <span>Registar</span>
              </button>
            </div>
          )}
        </div>

        <div className="header-right">
          <button className="header-btn help-btn" title="Ajuda">
            <BiHelpCircle size={24} />
          </button>

          {user && (
            <div className="user-menu-container" style={{ position: 'relative' }}>
              <div
                className="header-btn user-btn"
                title="Perfil"
                onClick={toggleDropdown}
                style={{ display: 'flex', alignItems: 'center', textAlign: 'left', background: 'transparent', border: 'none', cursor: 'pointer' }}
              >
                <div style={{ backgroundColor: '#e2e8f0', borderRadius: '50%', padding: '6px', display: 'flex' }}>
                  <BiUser size={20} color="#2c3e50" />
                </div>
                <div style={{ marginLeft: '10px', display: 'flex', flexDirection: 'column' }}>
                  <span style={{ fontSize: '14px', fontWeight: 'bold', color: '#333', lineHeight: '1.2' }}>{user.name}</span>
                  <span style={{ fontSize: '12px', color: '#666', lineHeight: '1.2' }}>{roleText[user.role] || user.role}</span>
                </div>
              </div>
              {isDropdownOpen && (
                <div className="dropdown-menu" style={{ position: 'absolute', top: '100%', right: '0', background: 'rgba(255, 255, 255, 0.95)', backdropFilter: 'blur(10px)', border: '1px solid rgba(0,0,0,0.1)', borderRadius: '12px', padding: '10px', minWidth: '200px', boxShadow: '0 10px 30px rgba(0,0,0,0.1)', zIndex: 1000, marginTop: '10px' }}>
                  <button
                    className="dropdown-item"
                    onClick={() => handleMenuClick('Meu Perfil')}
                    style={{ width: '100%', padding: '10px', textAlign: 'left', border: 'none', background: 'none', cursor: 'pointer', fontSize: '14px', fontWeight: '500', borderRadius: '8px', marginBottom: '5px' }}
                  >
                    Meu Perfil
                  </button>
                  <button
                    className="dropdown-item"
                    onClick={() => handleMenuClick('Antigas Atividades')}
                    style={{ width: '100%', padding: '10px', textAlign: 'left', border: 'none', background: 'none', cursor: 'pointer', fontSize: '14px', fontWeight: '500', borderRadius: '8px', marginBottom: '5px' }}
                  >
                    Atividade Recente
                  </button>
                  <hr style={{ border: 'none', borderTop: '1px solid #eee', margin: '5px 0' }} />
                  {user.role === 'Staff' && (
                    <button
                      className="dropdown-item"
                      onClick={() => handleMenuClick('Painel de Administração')}
                      style={{ width: '100%', padding: '10px', textAlign: 'left', border: 'none', background: 'none', cursor: 'pointer', fontSize: '14px', fontWeight: 'bold', borderRadius: '8px', marginBottom: '5px', color: '#3498db' }}
                    >
                      Painel de Admin
                    </button>
                  )}
                  <button
                    className="dropdown-item logout"
                    onClick={() => handleMenuClick('Logout')}
                    style={{ width: '100%', padding: '10px', textAlign: 'left', border: 'none', background: 'none', cursor: 'pointer', fontSize: '14px', fontWeight: '600', color: '#e74c3c', borderRadius: '8px' }}
                  >
                    Terminar Sessão
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

export default Header;