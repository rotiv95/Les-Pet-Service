import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { BiUser, BiBarChartAlt2, BiCheckShield, BiLogOut, BiBlock, BiCheckCircle } from 'react-icons/bi';
import './Admin.css';

function AdminUsers() {
    const [users, setUsers] = useState([]);
    const navigate = useNavigate();
    const currentUser = JSON.parse(localStorage.getItem('user'));

    useEffect(() => {
        if (!currentUser || currentUser.role !== 'Staff') {
            navigate('/login');
            return;
        }

        fetchUsers();
    }, [navigate]);

    const fetchUsers = async () => {
        try {
            const res = await fetch('http://localhost:5000/api/admin/users', {
                headers: {
                    'Authorization': `Bearer ${currentUser.token}`
                }
            });
            if (res.ok) {
                const data = await res.json();
                setUsers(data);
            }
        } catch (error) {
            console.error('Failed to load users', error);
        }
    };

    const handleToggleStatus = async (id) => {
        if (!window.confirm("Tens a certeza que queres alterar o estado deste utilizador?")) return;

        try {
            const res = await fetch(`http://localhost:5000/api/admin/users/${id}/status`, {
                method: 'PUT',
                headers: {
                    'Authorization': `Bearer ${currentUser.token}`
                }
            });

            if (res.ok) {
                // Atualiza a lista na UI sem recarregar a página
                fetchUsers();
            } else {
                const errorData = await res.json();
                alert(errorData.message);
            }
        } catch (error) {
            alert("Erro ao alterar estado.");
        }
    };

    const handleExitAdmin = () => {
        navigate('/');
    };

    return (
        <div className="admin-layout">
            {/* Sidebar (Mesma do Dashboard) */}
            <aside className="admin-sidebar">
                <div className="admin-brand">
                    <h2>WePet4You</h2>
                    <span className="admin-badge">Admin</span>
                </div>
                <nav className="admin-nav">
                    <button className="admin-nav-item" onClick={() => navigate('/admin')}>
                        <BiBarChartAlt2 size={20} /> Dashboard
                    </button>
                    <button className="admin-nav-item active" onClick={() => navigate('/admin/users')}>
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
                    <h1>Gestão de Utilizadores</h1>
                    <p>Suspender, ativar ou rever contas registadas.</p>
                </header>

                <section className="admin-table-container">
                    <table className="admin-table">
                        <thead>
                            <tr>
                                <th>Nome</th>
                                <th>Email</th>
                                <th>Role</th>
                                <th>Estado</th>
                                <th>Ações</th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.map(u => (
                                <tr key={u.id}>
                                    <td>{u.name}</td>
                                    <td>{u.email}</td>
                                    <td>
                                        <span className={`role-badge role-${u.role.toLowerCase()}`}>{u.role}</span>
                                    </td>
                                    <td>
                                        <span className={`status-badge ${u.isActive ? 'active' : 'suspended'}`}>
                                            {u.isActive ? 'Ativo' : 'Suspenso'}
                                        </span>
                                    </td>
                                    <td>
                                        {u.id !== currentUser.id && (
                                            <button
                                                className={`action-btn ${u.isActive ? 'btn-suspend' : 'btn-activate'}`}
                                                onClick={() => handleToggleStatus(u.id)}
                                                title={u.isActive ? "Suspender Conta" : "Ativar Conta"}
                                            >
                                                {u.isActive ? <BiBlock size={18} /> : <BiCheckCircle size={18} />}
                                                {u.isActive ? ' Suspender' : ' Ativar'}
                                            </button>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </section>
            </main>
        </div>
    );
}

export default AdminUsers;
