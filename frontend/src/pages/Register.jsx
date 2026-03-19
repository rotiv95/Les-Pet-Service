import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Auth.css';

function Register() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('Client'); // Toggle default
    const navigate = useNavigate();

    const handleRegister = async (e) => {
        e.preventDefault();
        try {
            const res = await fetch('http://localhost:5000/api/auth/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name, email, password, role })
            });
            const data = await res.json();

            if (res.ok) {
                localStorage.setItem('user', JSON.stringify(data));
                alert('Conta criada com sucesso!');
                navigate('/'); // Redireciona para a Home
            } else {
                alert(data.message || 'Erro no registo');
            }
        } catch (error) {
            console.error(error);
            alert('Erro de conexão com o servidor');
        }
    };

    return (
        <div className="auth-container">
            <h2>Criar Conta - WePet4You</h2>
            <form onSubmit={handleRegister} className="auth-form">
                <label>Nome Completo</label>
                <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                />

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
                    <label>
                        <input
                            type="radio"
                            name="role"
                            value="Staff"
                            checked={role === 'Staff'}
                            onChange={() => setRole('Staff')}
                        />
                        Administração Clínica (Staff)
                    </label>
                </div>

                <button type="submit" className="auth-btn">Registar</button>
            </form>
            <p>Já tens conta? <Link to="/login">Entra aqui</Link></p>
        </div>
    );
}

export default Register;
