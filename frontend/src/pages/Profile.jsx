import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/header';
import './Profile.css';

function Profile() {
    const [profile, setProfile] = useState({});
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

    const navigate = useNavigate();

    useEffect(() => {
        fetchProfile();
        // eslint-disable-next-line
    }, [navigate]);

    const fetchProfile = async () => {
        const loggedInUser = localStorage.getItem('user');
        if (!loggedInUser) {
            navigate('/login');
            return;
        }

        try {
            const userObj = JSON.parse(loggedInUser);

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

        } catch (err) {
            setError('Erro de ligação ao servidor.');
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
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
            </div>
        </div>
    );
}

export default Profile;
