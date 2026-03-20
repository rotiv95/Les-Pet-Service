import React, { useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import './Auth.css';

function getStrength(pwd) {
    if (pwd.length === 0) return null;
    if (pwd.length < 8) return { label: 'Mínimo 8 caracteres', color: '#e53e3e', width: '20%' };
    if (/^(.)\1+$/.test(pwd)) return { label: 'Fraca', color: '#e53e3e', width: '33%' };
    const digits = pwd.split('').map(Number);
    if (digits.every(d => !isNaN(d))) {
        const diffs = digits.slice(1).map((d, i) => d - digits[i]);
        if (diffs.every(d => d === 1) || diffs.every(d => d === -1))
            return { label: 'Fraca', color: '#e53e3e', width: '33%' };
    }
    let score = 0;
    if (/[A-Z]/.test(pwd)) score++;
    if (/[0-9]/.test(pwd)) score++;
    if (/[^A-Za-z0-9]/.test(pwd)) score++;
    if (score === 0) return { label: 'Fraca', color: '#e53e3e', width: '33%' };
    if (score === 1) return { label: 'Média', color: '#dd6b20', width: '66%' };
    return { label: 'Forte', color: '#38a169', width: '100%' };
}

function ResetPassword() {
    const [searchParams] = useSearchParams();
    const token = searchParams.get('token');
    const navigate = useNavigate();

    const [password, setPassword] = useState('');
    const [confirm, setConfirm] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const strength = getStrength(password);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (password.length < 8) {
            setError('A palavra-passe deve ter no mínimo 8 caracteres.');
            return;
        }
        if (password.length > 16) {
            setError('A palavra-passe não pode ter mais de 16 caracteres.');
            return;
        }
        if (password !== confirm) {
            setError('As palavras-passe não coincidem.');
            return;
        }
        setLoading(true);
        setError('');
        setMessage('');
        try {
            const res = await fetch('http://localhost:5000/api/auth/reset-password', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ token, password }),
            });
            const data = await res.json();
            if (res.ok) {
                setMessage('Palavra-passe alterada! A redirecionar...');
                setTimeout(() => navigate('/login'), 2500);
            } else {
                setError(data.message || 'Erro ao redefinir palavra-passe.');
            }
        } catch {
            setError('Erro de conexão com o servidor.');
        } finally {
            setLoading(false);
        }
    };

    if (!token) {
        return (
            <div className="auth-container">
                <h2>Link inválido</h2>
                <p>Este link de recuperação é inválido ou já expirou.</p>
            </div>
        );
    }

    return (
        <div className="auth-container">
            <h2>Nova Palavra-Passe</h2>
            <form onSubmit={handleSubmit} className="auth-form">
                <label>Nova palavra-passe <span style={{ color: '#888', fontWeight: 400 }}>(8–16 caracteres)</span></label>
                <div className="password-wrapper">
                    <input
                        type={showPassword ? 'text' : 'password'}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        minLength={8}
                        maxLength={16}
                    />
                    <button type="button" className="password-toggle" onClick={() => setShowPassword(p => !p)}>
                        {showPassword ? <FaEyeSlash /> : <FaEye />}
                    </button>
                </div>
                {strength && (
                    <div style={{ marginTop: '8px' }}>
                        <div style={{ background: '#e2e8f0', borderRadius: '4px', height: '6px' }}>
                            <div style={{
                                width: strength.width,
                                background: strength.color,
                                height: '6px',
                                borderRadius: '4px',
                                transition: 'width 0.3s ease'
                            }} />
                        </div>
                        <span style={{ fontSize: '12px', color: strength.color, fontWeight: 600 }}>
                            {strength.label}
                        </span>
                    </div>
                )}
                <label>Confirmar palavra-passe</label>
                <div className="password-wrapper">
                    <input
                        type={showConfirm ? 'text' : 'password'}
                        value={confirm}
                        onChange={(e) => setConfirm(e.target.value)}
                        required
                        minLength={8}
                        maxLength={16}
                    />
                    <button type="button" className="password-toggle" onClick={() => setShowConfirm(p => !p)}>
                        {showConfirm ? <FaEyeSlash /> : <FaEye />}
                    </button>
                </div>
                <button type="submit" className="auth-btn" disabled={loading}>
                    {loading ? 'A guardar...' : 'Definir nova palavra-passe'}
                </button>
            </form>
            {message && <p style={{ color: 'green', marginTop: '16px' }}>{message}</p>}
            {error && <p style={{ color: 'red', marginTop: '16px' }}>{error}</p>}
        </div>
    );
}

export default ResetPassword;
