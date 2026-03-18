import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/header';
import './Profile.css';

function Profile() {
    const [profile, setProfile] = useState({});
    const [animals, setAnimals] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Edit mode state profile
    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        gender: '',
        age: '',
        bio: '',
        phoneNumber: '',
    });

    // Add Animal state
    const [isAddingAnimal, setIsAddingAnimal] = useState(false);
    const [animalData, setAnimalData] = useState({
        name: '',
        species: '',
        breed: '',
        age: '',
        behavior: '',
        healthIssues: '',
        emoji: '🐾'
    });

    // Edit Animal State
    const [editingAnimalId, setEditingAnimalId] = useState(null);
    const [editAnimalData, setEditAnimalData] = useState({});

    const navigate = useNavigate();

    useEffect(() => {
        fetchProfileAndAnimals();
        // eslint-disable-next-line
    }, [navigate]);

    const fetchProfileAndAnimals = async () => {
        const loggedInUser = localStorage.getItem('user');
        if (!loggedInUser) {
            navigate('/login');
            return;
        }

        try {
            const userObj = JSON.parse(loggedInUser);

            // Fetch Profile
            const resProfile = await fetch('http://localhost:5000/api/users/profile', {
                headers: {
                    'Authorization': `Bearer ${userObj.token}`
                }
            });

            if (resProfile.ok) {
                const data = await resProfile.json();
                setProfile(data);
                setFormData({
                    name: data.name || '',
                    gender: data.gender || 'Não especificado',
                    age: data.age || '',
                    bio: data.bio || '',
                    phoneNumber: data.phoneNumber || '',
                });
            } else {
                setError('Sessão expirada. Por favor faz login novamente.');
                localStorage.removeItem('user');
                navigate('/login');
                return;
            }

            // Se for Cliente, fetch aos Animais
            if (userObj.role === 'Client') {
                const resAnimals = await fetch('http://localhost:5000/api/animals/my-animals', {
                    headers: {
                        'Authorization': `Bearer ${userObj.token}`
                    }
                });
                if (resAnimals.ok) {
                    const dataAnimals = await resAnimals.json();
                    setAnimals(dataAnimals);
                }
            }

        } catch (err) {
            setError('Erro de ligação ao servidor.');
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleAnimalChange = (e) => {
        setAnimalData({ ...animalData, [e.target.name]: e.target.value });
    };

    const handleSaveProfile = async (e) => {
        e.preventDefault();
        const loggedInUser = localStorage.getItem('user');
        const userObj = JSON.parse(loggedInUser);

        try {
            const res = await fetch('http://localhost:5000/api/users/profile', {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${userObj.token}`
                },
                body: JSON.stringify(formData)
            });
            if (res.ok) {
                const data = await res.json();
                setProfile(data);
                userObj.name = data.name;
                localStorage.setItem('user', JSON.stringify(userObj));
                setIsEditing(false);
                alert('Perfil atualizado com sucesso!');
            } else {
                alert('Erro ao guardar as alterações.');
            }
        } catch (err) {
            alert('Erro de rede.');
        }
    };

    const handleSaveAnimal = async (e) => {
        e.preventDefault();
        const loggedInUser = localStorage.getItem('user');
        const userObj = JSON.parse(loggedInUser);

        try {
            const res = await fetch('http://localhost:5000/api/animals/my-animals', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${userObj.token}`
                },
                body: JSON.stringify(animalData)
            });
            if (res.ok) {
                const newAnimal = await res.json();
                setAnimals([...animals, newAnimal]);
                setIsAddingAnimal(false);
                setAnimalData({ name: '', species: '', breed: '', gender: 'Desconhecido', age: '', behavior: '', healthIssues: '', emoji: '🐾' });
                alert('Animal registado com sucesso!');
            } else {
                alert('Erro ao registar animal.');
            }
        } catch (err) {
            alert('Erro de rede.');
        }
    };

    const handleEditAnimalClick = (animal) => {
        setEditingAnimalId(animal.id);
        setEditAnimalData({
            name: animal.name || '',
            species: animal.species || '',
            breed: animal.breed || '',
            gender: animal.gender || 'Desconhecido',
            age: animal.age || '',
            behavior: animal.behavior || '',
            healthIssues: animal.healthIssues || '',
            emoji: animal.emoji || '🐾'
        });
    };

    const handleEditAnimalChange = (e) => {
        setEditAnimalData({ ...editAnimalData, [e.target.name]: e.target.value });
    };

    const handleUpdateAnimal = async (e, animalId) => {
        e.preventDefault();
        const loggedInUser = localStorage.getItem('user');
        const userObj = JSON.parse(loggedInUser);

        try {
            const res = await fetch(`http://localhost:5000/api/animals/${animalId}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${userObj.token}`
                },
                body: JSON.stringify(editAnimalData)
            });
            if (res.ok) {
                const updatedAnimal = await res.json();
                setAnimals(animals.map(a => a.id === animalId ? updatedAnimal : a));
                setEditingAnimalId(null);
                alert('Animal atualizado com sucesso!');
            } else {
                alert('Erro ao atualizar animal.');
            }
        } catch (err) {
            alert('Erro de rede.');
        }
    };

    if (loading) return <div><Header /><div className="profile-container">A carregar...</div></div>;
    if (error) return <div><Header /><div className="profile-container">{error}</div></div>;

    return (
        <div className="profile-page">
            <Header />
            <div className="profile-container">
                <div className="profile-card">
                    <div className="profile-header">
                        <div className="profile-avatar">
                            {profile?.name?.charAt(0).toUpperCase()}
                        </div>
                        <h2>{profile?.name}</h2>
                        <span className="profile-role badge">{profile?.role}</span>
                    </div>

                    {isEditing ? (
                        <form onSubmit={handleSaveProfile} className="profile-form">
                            <div className="form-group" style={{ textAlign: "left", marginBottom: "15px" }}>
                                <label style={{ display: "block", marginBottom: "5px", color: "#555" }}>Nome</label>
                                <input style={{ width: "100%", padding: "10px", borderRadius: "5px", border: "1px solid #ccc" }} type="text" name="name" value={formData.name} onChange={handleChange} required />
                            </div>

                            <div className="form-group" style={{ textAlign: "left", marginBottom: "15px" }}>
                                <label style={{ display: "block", marginBottom: "5px", color: "#555" }}>Contacto Telefónico</label>
                                <input style={{ width: "100%", padding: "10px", borderRadius: "5px", border: "1px solid #ccc" }} type="text" name="phoneNumber" value={formData.phoneNumber || ''} onChange={handleChange} placeholder="O teu nº telemóvel..." />
                            </div>

                            <div className="form-group" style={{ textAlign: "left", marginBottom: "15px" }}>
                                <label style={{ display: "block", marginBottom: "5px", color: "#555" }}>Género / Sexo</label>
                                <select style={{ width: "100%", padding: "10px", borderRadius: "5px", border: "1px solid #ccc" }} name="gender" value={formData.gender} onChange={handleChange}>
                                    <option value="Masculino">Masculino</option>
                                    <option value="Feminino">Feminino</option>
                                    <option value="Outro">Outro</option>
                                    <option value="Não especificado">Não especificado</option>
                                </select>
                            </div>

                            <div className="form-group" style={{ textAlign: "left", marginBottom: "15px" }}>
                                <label style={{ display: "block", marginBottom: "5px", color: "#555" }}>Idade</label>
                                <input style={{ width: "100%", padding: "10px", borderRadius: "5px", border: "1px solid #ccc" }} type="number" name="age" value={formData.age} onChange={handleChange} />
                            </div>

                            <div className="form-group" style={{ textAlign: "left", marginBottom: "15px" }}>
                                <label style={{ display: "block", marginBottom: "5px", color: "#555" }}>Biografia</label>
                                <textarea style={{ width: "100%", padding: "10px", borderRadius: "5px", border: "1px solid #ccc" }} name="bio" rows="4" value={formData.bio} onChange={handleChange} placeholder="Fala um pouco sobre ti..." />
                            </div>

                            <div className="profile-actions">
                                <button type="submit" className="btn-save" style={{ background: "#4B55E8", color: "white", padding: "10px 20px", border: "none", borderRadius: "5px", cursor: "pointer", marginRight: "10px" }}>Guardar</button>
                                <button type="button" className="btn-cancel" onClick={() => setIsEditing(false)} style={{ background: "#f44336", color: "white", padding: "10px 20px", border: "none", borderRadius: "5px", cursor: "pointer" }}>Cancelar</button>
                            </div>
                        </form>
                    ) : (
                        <div className="profile-details">
                            <div className="detail-group">
                                <label>Email de Registo</label>
                                <p>{profile?.email}</p>
                            </div>
                            <div className="detail-group">
                                <label>Contacto (Telemóvel)</label>
                                <p>{profile?.phoneNumber || "Não definido"}</p>
                            </div>
                            <div className="detail-group">
                                <label>Género</label>
                                <p>{profile?.gender}</p>
                            </div>
                            <div className="detail-group">
                                <label>Idade</label>
                                <p>{profile?.age ? profile.age + " anos" : "Não definido"}</p>
                            </div>
                            <div className="detail-group">
                                <label>Biografia</label>
                                <p>{profile?.bio || "Ainda não escreveste nenhuma biografia."}</p>
                            </div>

                            <div className="profile-actions">
                                <button className="btn-edit" onClick={() => setIsEditing(true)}>Editar Perfil</button>
                            </div>
                        </div>
                    )}
                </div>

                {/* Secção de Animais (Apenas para Clientes) */}
                {profile?.role === 'Client' && (
                    <div className="profile-card" style={{ marginTop: '20px' }}>
                        <h3 style={{ borderBottom: "1px solid #eee", paddingBottom: "10px", marginBottom: "20px" }}>Os Meus Animais</h3>

                        {animals.length === 0 && !isAddingAnimal ? (
                            <p style={{ color: "#777", marginBottom: "20px" }}>Ainda não registaste nenhum animal de estimação.</p>
                        ) : (
                            <ul style={{ listStyle: "none", padding: 0, marginBottom: "20px" }}>
                                {animals.map((animal) => (
                                    <li key={animal.id} style={{ background: "#f9f9f9", padding: "15px", borderRadius: "8px", marginBottom: "10px", border: "1px solid #eee", textAlign: "left" }}>
                                        {editingAnimalId === animal.id ? (
                                            <form onSubmit={(e) => handleUpdateAnimal(e, animal.id)} className="profile-form">
                                                <div style={{ display: "flex", gap: "10px", marginBottom: "10px" }}>
                                                    <div className="form-group" style={{ flex: 1 }}>
                                                        <label>Nome <span style={{ color: "red" }}>*</span></label>
                                                        <input style={{ width: "100%", padding: "8px", borderRadius: "5px", border: "1px solid #ccc" }} type="text" name="name" value={editAnimalData.name} onChange={handleEditAnimalChange} required />
                                                    </div>
                                                    <div className="form-group" style={{ width: "80px" }}>
                                                        <label>Emoji</label>
                                                        <select style={{ width: "100%", padding: "8px", borderRadius: "5px", border: "1px solid #ccc", background: "white", fontSize: "16px" }} name="emoji" value={editAnimalData.emoji} onChange={handleEditAnimalChange}>
                                                            <option value="🐾">🐾</option>
                                                            <option value="🐶">🐶</option>
                                                            <option value="🐱">🐱</option>
                                                            <option value="🐰">🐰</option>
                                                            <option value="🦜">🦜</option>
                                                            <option value="🐢">🐢</option>
                                                            <option value="🐠">🐠</option>
                                                            <option value="🐍">🐍</option>
                                                            <option value="🐹">🐹</option>
                                                            <option value="🐎">🐎</option>
                                                        </select>
                                                    </div>
                                                </div>

                                                <div style={{ display: "flex", gap: "10px", marginBottom: "10px" }}>
                                                    <div className="form-group" style={{ flex: 1 }}>
                                                        <label>Espécie <span style={{ color: "red" }}>*</span></label>
                                                        <input style={{ width: "100%", padding: "8px", borderRadius: "5px", border: "1px solid #ccc" }} type="text" name="species" value={editAnimalData.species} onChange={handleEditAnimalChange} required />
                                                    </div>
                                                    <div className="form-group" style={{ flex: 1 }}>
                                                        <label>Raça</label>
                                                        <input style={{ width: "100%", padding: "8px", borderRadius: "5px", border: "1px solid #ccc" }} type="text" name="breed" value={editAnimalData.breed} onChange={handleEditAnimalChange} />
                                                    </div>
                                                </div>

                                                <div style={{ display: "flex", gap: "10px", marginBottom: "10px" }}>
                                                    <div className="form-group" style={{ flex: 1 }}>
                                                        <label>Género / Sexo</label>
                                                        <select style={{ width: "100%", padding: "8px", borderRadius: "5px", border: "1px solid #ccc", background: "white" }} name="gender" value={editAnimalData.gender} onChange={handleEditAnimalChange}>
                                                            <option value="Desconhecido">Não especificado</option>
                                                            <option value="Masculino">Masculino</option>
                                                            <option value="Feminino">Feminino</option>
                                                        </select>
                                                    </div>
                                                    <div className="form-group" style={{ flex: 1 }}>
                                                        <label>Idade (Anos)</label>
                                                        <input style={{ width: "100%", padding: "8px", borderRadius: "5px", border: "1px solid #ccc" }} type="number" name="age" value={editAnimalData.age} onChange={handleEditAnimalChange} min="0" />
                                                    </div>
                                                </div>

                                                <div className="form-group" style={{ marginBottom: "10px" }}>
                                                    <label>Comportamento</label>
                                                    <textarea style={{ width: "100%", padding: "8px", borderRadius: "5px", border: "1px solid #ccc" }} name="behavior" rows="2" value={editAnimalData.behavior} onChange={handleEditAnimalChange} />
                                                </div>

                                                <div className="form-group" style={{ marginBottom: "15px" }}>
                                                    <label>Problemas de Saúde / Alergias</label>
                                                    <textarea style={{ width: "100%", padding: "8px", borderRadius: "5px", border: "1px solid #ccc" }} name="healthIssues" rows="2" value={editAnimalData.healthIssues} onChange={handleEditAnimalChange} />
                                                </div>

                                                <div style={{ display: "flex", justifyContent: "flex-end", gap: "10px" }}>
                                                    <button type="submit" style={{ background: "#4B55E8", color: "white", padding: "6px 12px", border: "none", borderRadius: "5px", cursor: "pointer", fontSize: "12px" }}>Guardar Alterações</button>
                                                    <button type="button" onClick={() => setEditingAnimalId(null)} style={{ background: "#999", color: "white", padding: "6px 12px", border: "none", borderRadius: "5px", cursor: "pointer", fontSize: "12px" }}>Cancelar</button>
                                                </div>
                                            </form>
                                        ) : (
                                            <>
                                                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                                                    <h4 style={{ margin: "0 0 5px 0", color: "#4B55E8", fontSize: "1.2rem" }}>
                                                        <span style={{ fontSize: "1.4rem", marginRight: "5px" }}>{animal.emoji || '🐾'}</span>
                                                        {animal.name}
                                                    </h4>
                                                    <button onClick={() => handleEditAnimalClick(animal)} style={{ background: "transparent", border: "none", color: "#666", cursor: "pointer", textDecoration: "underline", fontSize: "12px" }}>
                                                        Editar
                                                    </button>
                                                </div>
                                                <p style={{ margin: "0 0 5px 0", fontSize: "14px" }}><strong>Espécie:</strong> {animal.species} | <strong>Raça:</strong> {animal.breed || 'N/A'} | <strong>Sexo:</strong> {animal.gender} | <strong>Idade:</strong> {animal.age ? animal.age + ' anos' : 'N/A'}</p>
                                                <p style={{ margin: "0", fontSize: "14px", color: "#555" }}><strong>Comportamento:</strong> {animal.behavior || 'Não definido'}</p>
                                                {animal.healthIssues && (
                                                    <p style={{ margin: "5px 0 0 0", fontSize: "14px", color: "#d32f2f" }}><strong>Avisos de Saúde:</strong> {animal.healthIssues}</p>
                                                )}
                                            </>
                                        )}
                                    </li>
                                ))}
                            </ul>
                        )}

                        {isAddingAnimal ? (
                            <form onSubmit={handleSaveAnimal} className="profile-form" style={{ background: "#f4f6f8", padding: "20px", borderRadius: "8px" }}>
                                <h4 style={{ marginTop: 0 }}>Novo Animal</h4>
                                <div style={{ display: "flex", gap: "10px", marginBottom: "10px" }}>
                                    <div className="form-group" style={{ flex: 1, textAlign: "left" }}>
                                        <label>Nome do Animal <span style={{ color: "red" }}>*</span></label>
                                        <input style={{ width: "100%", padding: "8px", borderRadius: "5px", border: "1px solid #ccc" }} type="text" name="name" value={animalData.name} onChange={handleAnimalChange} required />
                                    </div>
                                    <div className="form-group" style={{ width: "80px", textAlign: "left" }}>
                                        <label>Emoji</label>
                                        <select style={{ width: "100%", padding: "8px", borderRadius: "5px", border: "1px solid #ccc", background: "white", fontSize: "16px" }} name="emoji" value={animalData.emoji} onChange={handleAnimalChange}>
                                            <option value="🐾">🐾</option>
                                            <option value="🐶">🐶</option>
                                            <option value="🐱">🐱</option>
                                            <option value="🐰">🐰</option>
                                            <option value="🦜">🦜</option>
                                            <option value="🐢">🐢</option>
                                            <option value="🐠">🐠</option>
                                            <option value="🐍">🐍</option>
                                            <option value="🐹">🐹</option>
                                            <option value="🐎">🐎</option>
                                        </select>
                                    </div>
                                </div>

                                <div style={{ display: "flex", gap: "10px" }}>
                                    <div className="form-group" style={{ textAlign: "left", marginBottom: "10px", flex: 1 }}>
                                        <label>Espécie <span style={{ color: "red" }}>*</span></label>
                                        <input style={{ width: "100%", padding: "8px", borderRadius: "5px", border: "1px solid #ccc" }} type="text" name="species" placeholder="Ex: Cão, Gato..." value={animalData.species} onChange={handleAnimalChange} required />
                                    </div>
                                    <div className="form-group" style={{ textAlign: "left", marginBottom: "10px", flex: 1 }}>
                                        <label>Raça</label>
                                        <input style={{ width: "100%", padding: "8px", borderRadius: "5px", border: "1px solid #ccc" }} type="text" name="breed" value={animalData.breed} onChange={handleAnimalChange} />
                                    </div>
                                </div>

                                <div style={{ display: "flex", gap: "10px" }}>
                                    <div className="form-group" style={{ textAlign: "left", marginBottom: "10px", flex: 1 }}>
                                        <label>Género / Sexo</label>
                                        <select style={{ width: "100%", padding: "8px", borderRadius: "5px", border: "1px solid #ccc", background: "white" }} name="gender" value={animalData.gender} onChange={handleAnimalChange}>
                                            <option value="Desconhecido">Não especificado</option>
                                            <option value="Masculino">Masculino</option>
                                            <option value="Feminino">Feminino</option>
                                        </select>
                                    </div>
                                    <div className="form-group" style={{ textAlign: "left", marginBottom: "10px", flex: 1 }}>
                                        <label>Idade (Anos)</label>
                                        <input style={{ width: "100%", padding: "8px", borderRadius: "5px", border: "1px solid #ccc" }} type="number" name="age" value={animalData.age} onChange={handleAnimalChange} min="0" />
                                    </div>
                                </div>

                                <div className="form-group" style={{ textAlign: "left", marginBottom: "10px" }}>
                                    <label>Comportamento (Importante para o parceiro)</label>
                                    <textarea style={{ width: "100%", padding: "8px", borderRadius: "5px", border: "1px solid #ccc" }} name="behavior" rows="2" placeholder="Ex: Amigável com cães, assusta-se com barulhos..." value={animalData.behavior} onChange={handleAnimalChange} />
                                </div>

                                <div className="form-group" style={{ textAlign: "left", marginBottom: "15px" }}>
                                    <label>Problemas de Saúde / Alergias</label>
                                    <textarea style={{ width: "100%", padding: "8px", borderRadius: "5px", border: "1px solid #ccc" }} name="healthIssues" rows="2" value={animalData.healthIssues} onChange={handleAnimalChange} />
                                </div>

                                <div className="profile-actions">
                                    <button type="submit" className="btn-save" style={{ background: "#4B55E8", color: "white", padding: "8px 15px", border: "none", borderRadius: "5px", cursor: "pointer", marginRight: "10px" }}>Adicionar Animal</button>
                                    <button type="button" className="btn-cancel" onClick={() => setIsAddingAnimal(false)} style={{ background: "#999", color: "white", padding: "8px 15px", border: "none", borderRadius: "5px", cursor: "pointer" }}>Cancelar</button>
                                </div>
                            </form>
                        ) : (
                            <button
                                onClick={() => setIsAddingAnimal(true)}
                                style={{ background: "#eef2ff", color: "#4B55E8", padding: "10px 20px", border: "1px solid #4B55E8", borderRadius: "5px", cursor: "pointer", fontWeight: "bold" }}>
                                + Registar um Animal
                            </button>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}

export default Profile;
