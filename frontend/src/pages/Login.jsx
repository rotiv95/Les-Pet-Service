import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Auth.css'; // Vamos criar um CSS comum para Login/Register

function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const res = await fetch('http://localhost:5000/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password })
            });
            const data = await res.json();

            if (res.ok) {
                localStorage.setItem('user', JSON.stringify(data));
                navigate('/home'); // Redireciona para a aba principal após sucesso
            } else {
                alert(data.message || 'Erro no login');
            }
        } catch (error) {
            console.error(error);
            alert('Erro de conexão com o servidor');
        }
    };

    return (
        <div className="auth-container">
            <h2>Entrar no WePet4You</h2>
            <form onSubmit={handleLogin} className="auth-form">
                <label>Email</label>
                <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />

                <label>Password</label>
                <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />

                <button type="submit" className="auth-btn">Entrar</button>
            </form>
            <div style={{ marginTop: '15px', fontSize: '14px' }}>
                <a href="#" onClick={(e) => { e.preventDefault(); alert('Funcionalidade de recuperação de palavra-passe em desenvolvimento! 🚀'); }} style={{ color: '#4B55E8', textDecoration: 'none', fontWeight: '500' }}>
                    Esqueceste-te da palavra-passe?
                </a>
            </div>
            <p>Ainda não tens conta? <Link to="/register">Regista-te aqui</Link></p>
        </div>
    );
}

export default Login;
