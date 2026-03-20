import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import './Auth.css';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate({ email, password }) {
    const errors = {};
    if (!email.trim()) errors.email = 'O email é obrigatório';
    else if (!EMAIL_REGEX.test(email)) errors.email = 'Introduza um email válido';
    if (!password) errors.password = 'A palavra-passe é obrigatória';
    return errors;
}

function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [errors, setErrors] = useState({});
    const [touched, setTouched] = useState({});
    const [serverError, setServerError] = useState('');
    const navigate = useNavigate();

    const currentValues = { email, password };
    const validationErrors = validate(currentValues);
    const isFormValid = Object.keys(validationErrors).length === 0;

    const handleBlur = (field) => {
        setTouched(t => ({ ...t, [field]: true }));
        setErrors(validate(currentValues));
    };

    const handleChange = (field, value) => {
        const updated = { ...currentValues, [field]: value };
        if (field === 'email') setEmail(value);
        if (field === 'password') setPassword(value);
        if (touched[field]) setErrors(validate(updated));
        if (serverError) setServerError('');
    };

    const handleLogin = async (e) => {
        e.preventDefault();
        setTouched({ email: true, password: true });
        const errs = validate(currentValues);
        setErrors(errs);
        if (Object.keys(errs).length > 0) return;

        setServerError('');
        try {
            const res = await fetch('http://localhost:5000/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password })
            });
            const data = await res.json();
            if (res.ok) {
                localStorage.setItem('user', JSON.stringify(data));
                navigate('/home');
            } else {
                setServerError(data.message || 'Email ou palavra-passe incorretos.');
            }
        } catch {
            setServerError('Erro de conexão com o servidor.');
        }
    };

    return (
        <div className="auth-container">
            <h2>Entrar no WePet4You</h2>
            <form onSubmit={handleLogin} className="auth-form" noValidate>
                <label>Email</label>
                <input
                    type="email"
                    value={email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    onBlur={() => handleBlur('email')}
                    className={touched.email && errors.email ? 'input-error' : ''}
                />
                {touched.email && errors.email && <span className="field-error">{errors.email}</span>}

                <label>Palavra-passe</label>
                <div className="password-wrapper">
                    <input
                        type={showPassword ? 'text' : 'password'}
                        value={password}
                        onChange={(e) => handleChange('password', e.target.value)}
                        onBlur={() => handleBlur('password')}
                        className={touched.password && errors.password ? 'input-error' : ''}
                    />
                    <button type="button" className="password-toggle" onClick={() => setShowPassword(p => !p)}>
                        {showPassword ? <FaEyeSlash /> : <FaEye />}
                    </button>
                </div>
                {touched.password && errors.password && <span className="field-error">{errors.password}</span>}

                {serverError && <span className="field-error" style={{ marginTop: '12px' }}>{serverError}</span>}

                <button type="submit" className="auth-btn" disabled={!isFormValid}>
                    Entrar
                </button>
            </form>
            <div style={{ marginTop: '15px', fontSize: '14px' }}>
                <Link to="/forgot-password" style={{ color: '#4B55E8', textDecoration: 'none', fontWeight: '500' }}>
                    Esqueceste-te da palavra-passe?
                </Link>
            </div>
            <p>Ainda não tens conta? <Link to="/register">Regista-te aqui</Link></p>
        </div>
    );
}

export default Login;
