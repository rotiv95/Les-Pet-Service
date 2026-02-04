import React, { useState } from 'react';
import { BiMapPin, BiChevronDown } from 'react-icons/bi';
import { MdPets, MdHouse, MdHomeWork, MdDirectionsWalk, MdAutoAwesome, MdDirectionsCar } from 'react-icons/md';
import './searchBar.css';

function SearchBar() {
  const [location, setLocation] = useState('');
  const [selectedService, setSelectedService] = useState('Passeio de Cão');
  const [petType, setPetType] = useState('Cão');

  const services = [
    { name: 'Pensão de Cão', icon: MdHouse },
    { name: 'Hospedagem', icon: MdHomeWork },
    { name: 'Passeio de Cão', icon: MdDirectionsWalk },
    { name: 'Creche de Cão', icon: MdPets },
    { name: 'Grooming', icon: MdAutoAwesome },
    { name: 'Táxi de Cão', icon: MdDirectionsCar },
  ];

  const petTypes = ['Cão', 'Gato', 'Coelho', 'Pássaro', 'Outro'];

  const handleSearch = (e) => {
    e.preventDefault();
    console.log({
      location,
      service: selectedService,
      petType,
    });
  };

  return (
    <section className="search-section">
      <div className="search-container">
        <div className="services-grid">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <button
                key={service.name}
                className={`service-btn ${selectedService === service.name ? 'active' : ''}`}
                onClick={() => setSelectedService(service.name)}
              >
                <Icon size={28} />
                <span>{service.name}</span>
              </button>
            );
          })}
        </div>

        <form onSubmit={handleSearch} className="search-form">
          <div className="form-group">
            <label>Perto de mim em</label>
            <div className="location-input">
              <BiMapPin className="location-icon" />
              <input
                type="text"
                placeholder="Cidade, Portugal"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              />
              <button type="button" className="clear-btn">✕</button>
            </div>
          </div>

          <div className="form-group">
            <label>Tipo de Animal</label>
            <div className="pet-type-select">
              <select value={petType} onChange={(e) => setPetType(e.target.value)}>
                {petTypes.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
              <BiChevronDown className="select-icon" />
            </div>
          </div>

          <button type="submit" className="search-btn">
            Procurar
          </button>
        </form>
      </div>
    </section>
  );
}

export default SearchBar;
