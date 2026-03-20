import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Auth.css';

function ForgotPassword() {
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        setMessage('');
        try {
            const res = await fetch('http://localhost:5000/api/auth/forgot-password', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email }),
            });
            const data = await res.json();
            if (res.ok) {
                setMessage(data.message);
            } else {
                setError(data.message || 'Erro ao enviar email.');
            }
        } catch {
            setError('Erro de conexão com o servidor.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-container">
            <h2>Recuperar Palavra-Passe</h2>
            <form onSubmit={handleSubmit} className="auth-form">
                <label>Email da conta</label>
                <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />
                <button type="submit" className="auth-btn" disabled={loading}>
                    {loading ? 'A enviar...' : 'Enviar link de recuperação'}
                </button>
            </form>
            {message && <p style={{ color: 'green', marginTop: '16px' }}>{message}</p>}
            {error && <p style={{ color: 'red', marginTop: '16px' }}>{error}</p>}
            <p><Link to="/login">Voltar ao Login</Link></p>
        </div>
    );
}

export default ForgotPassword;
