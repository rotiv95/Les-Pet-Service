import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import './Auth.css';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function getStrength(pwd) {
    if (pwd.length < 8) return null;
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

function validate({ name, email, password, confirmPassword }) {
    const errors = {};
    if (!name.trim()) errors.name = 'O nome é obrigatório';
    else if (name.trim().length < 2) errors.name = 'O nome deve ter pelo menos 2 caracteres';

    if (!email.trim()) errors.email = 'O email é obrigatório';
    else if (!EMAIL_REGEX.test(email)) errors.email = 'Introduza um email válido';

    if (!password) errors.password = 'A palavra-passe é obrigatória';
    else if (password.length < 8) errors.password = 'A palavra-passe deve ter pelo menos 8 caracteres';
    else if (password.length > 16) errors.password = 'A palavra-passe não pode ter mais de 16 caracteres';
    else if (!/[A-Z]/.test(password)) errors.password = 'A palavra-passe deve ter pelo menos 1 letra maiúscula';
    else if (!/[0-9]/.test(password)) errors.password = 'A palavra-passe deve ter pelo menos 1 número';

    if (!confirmPassword) errors.confirmPassword = 'Por favor confirma a palavra-passe';
    else if (confirmPassword !== password) errors.confirmPassword = 'As passwords não coincidem';

    return errors;
}

function Register() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);
    const [role, setRole] = useState('Client');
    const [errors, setErrors] = useState({});
    const [touched, setTouched] = useState({});
    const [serverError, setServerError] = useState('');
    const navigate = useNavigate();

    const currentValues = { name, email, password, confirmPassword };
    const validationErrors = validate(currentValues);
    const isFormValid = Object.keys(validationErrors).length === 0;
    const strength = getStrength(password);

    const handleBlur = (field) => {
        setTouched(t => ({ ...t, [field]: true }));
        setErrors(validate(currentValues));
    };

    const handleChange = (field, value) => {
        const updated = { ...currentValues, [field]: value };
        if (field === 'name') setName(value);
        if (field === 'email') setEmail(value);
        if (field === 'password') setPassword(value);
        if (field === 'confirmPassword') setConfirmPassword(value);
        // Re-validate touched fields (also re-validate confirmPassword when password changes)
        const shouldRevalidate = touched[field] || (field === 'password' && touched.confirmPassword);
        if (shouldRevalidate) {
            setErrors(validate(updated));
        }
    };

    const handleRegister = async (e) => {
        e.preventDefault();
        setTouched({ name: true, email: true, password: true, confirmPassword: true });
        const errs = validate(currentValues);
        setErrors(errs);
        if (Object.keys(errs).length > 0) return;

        setServerError('');
        try {
            const res = await fetch('http://localhost:5000/api/auth/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name, email, password, role })
            });
            const data = await res.json();
            if (res.ok) {
                localStorage.setItem('user', JSON.stringify(data));
                navigate('/');
            } else {
                setServerError(data.message || 'Erro no registo.');
            }
        } catch {
            setServerError('Erro de conexão com o servidor.');
        }
    };

    return (
        <div className="auth-container">
            <h2>Criar Conta - WePet4You</h2>
            <form onSubmit={handleRegister} className="auth-form" noValidate>
                <label>Nome Completo</label>
                <input
                    type="text"
                    value={name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    onBlur={() => handleBlur('name')}
                    className={touched.name && errors.name ? 'input-error' : ''}
                />
                {touched.name && errors.name && <span className="field-error">{errors.name}</span>}

                <label>Email</label>
                <input
                    type="email"
                    value={email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    onBlur={() => handleBlur('email')}
                    className={touched.email && errors.email ? 'input-error' : ''}
                />
                {touched.email && errors.email && <span className="field-error">{errors.email}</span>}

                <label>Palavra-passe <span style={{ color: '#888', fontWeight: 400 }}>(8–16 caracteres)</span></label>
                <div className="password-wrapper">
                    <input
                        type={showPassword ? 'text' : 'password'}
                        value={password}
                        onChange={(e) => handleChange('password', e.target.value)}
                        onBlur={() => handleBlur('password')}
                        maxLength={16}
                        className={touched.password && errors.password ? 'input-error' : ''}
                    />
                    <button type="button" className="password-toggle" onClick={() => setShowPassword(p => !p)}>
                        {showPassword ? <FaEyeSlash /> : <FaEye />}
                    </button>
                </div>
                {touched.password && errors.password && <span className="field-error">{errors.password}</span>}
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

                <label>Confirmar Palavra-passe</label>
                <div className="password-wrapper">
                    <input
                        type={showConfirm ? 'text' : 'password'}
                        value={confirmPassword}
                        onChange={(e) => handleChange('confirmPassword', e.target.value)}
                        onBlur={() => handleBlur('confirmPassword')}
                        maxLength={16}
                        className={touched.confirmPassword && errors.confirmPassword ? 'input-error' : ''}
                    />
                    <button type="button" className="password-toggle" onClick={() => setShowConfirm(p => !p)}>
                        {showConfirm ? <FaEyeSlash /> : <FaEye />}
                    </button>
                </div>
                {touched.confirmPassword && errors.confirmPassword && (
                    <span className="field-error">{errors.confirmPassword}</span>
                )}

                <div className="role-toggle">
                    <p>O que pretendes fazer?</p>
                    <label>
                        <input
                            type="radio"
                            name="role"
                            value="Client"
                            checked={role === 'Client'}
                            onChange={() => setRole('Client')}
                        />
                        Sou Dono de um Animal (Cliente)
                    </label>
                    <label>
                        <input
                            type="radio"
                            name="role"
                            value="Partner"
                            checked={role === 'Partner'}
                            onChange={() => setRole('Partner')}
                        />
                        Quero Prestar Serviços (Parceiro)
                    </label>
                </div>

                {serverError && <span className="field-error" style={{ marginTop: '12px' }}>{serverError}</span>}

                <button type="submit" className="auth-btn" disabled={!isFormValid}>
                    Registar
                </button>
            </form>
            <p>Já tens conta? <Link to="/login">Entra aqui</Link></p>
        </div>
    );
}

export default Register;
