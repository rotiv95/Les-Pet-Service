import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { BiUser, BiBarChartAlt2, BiCheckShield, BiLogOut } from 'react-icons/bi';
import './Admin.css';

function AdminDashboard() {
    const [stats, setStats] = useState(null);
    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem('user'));

    useEffect(() => {
        if (!user || user.role !== 'Staff') {
            navigate('/login');
            return;
        }

        const fetchStats = async () => {
            try {
                const res = await fetch('http://localhost:5000/api/admin/stats', {
                    headers: {
                        'Authorization': `Bearer ${user.token}`
                    }
                });
                if (res.ok) {
                    const data = await res.json();
                    setStats(data);
                }
            } catch (error) {
                console.error('Failed to load stats', error);
            }
        };

        fetchStats();
    }, [navigate]);

    const handleExitAdmin = () => {
        navigate('/');
    };

    if (!stats) return <div className="admin-loading">A carregar métricas...</div>;

    return (
        <div className="admin-layout">
            {/* Sidebar */}
            <aside className="admin-sidebar">
                <div className="admin-brand">
                    <h2>WePet4You</h2>
                    <span className="admin-badge">Admin</span>
                </div>
                <nav className="admin-nav">
                    <button className="admin-nav-item active" onClick={() => navigate('/admin')}>
                        <BiBarChartAlt2 size={20} /> Dashboard
                    </button>
                    <button className="admin-nav-item" onClick={() => navigate('/admin/users')}>
                        <BiUser size={20} /> Utilizadores
                    </button>
                    <button className="admin-nav-item" onClick={() => alert('Em desenvolvimento')}>
                        <BiCheckShield size={20} /> Aprovar Parceiros
                    </button>
                </nav>
                <div className="admin-sidebar-footer">
                    <button className="admin-logout-btn" onClick={handleExitAdmin}>
                        <BiLogOut size={20} /> Voltar ao Site
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="admin-main">
                <header className="admin-header">
                    <h1>Resumo Geral</h1>
                    <p>Bem-vindo ao centro de comando, {user?.name}.</p>
                </header>

                <section className="admin-stats-grid">
                    <div className="stat-card">
                        <h3>Total Utilizadores</h3>
                        <p className="stat-value">{stats.users.total}</p>
                        <div className="stat-details">
                            <span>{stats.users.clients} Clientes</span> | <span>{stats.users.partners} Parceiros</span> | <span>{stats.users.staff} Staff</span>
                        </div>
                    </div>
                    <div className="stat-card">
                        <h3>Animais Registados</h3>
                        <p className="stat-value">{stats.animals.total}</p>
                    </div>
                    <div className="stat-card highlight">
                        <h3>Receita Total</h3>
                        <p className="stat-value">€ {stats.reservations.revenue}</p>
                        <span>Brevemente...</span>
                    </div>
                    <div className="stat-card">
                        <h3>Reservas</h3>
                        <p className="stat-value">{stats.reservations.total}</p>
                        <span>Brevemente...</span>
                    </div>
                </section>
            </main>
        </div>
    );
}

export default AdminDashboard;
