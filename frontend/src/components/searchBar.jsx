import React, { useState } from 'react';
import { BiMapPin, BiChevronDown } from 'react-icons/bi';
import { MdHouse, MdDirectionsWalk, MdDirectionsCar } from 'react-icons/md';
import './searchBar.css';

function SearchBar() {
  const [location, setLocation] = useState('');
  const [selectedService, setSelectedService] = useState('Pet Sitting');
  const [petType, setPetType] = useState('Dog');
  const [other, setOther] = useState('');

  const services = [
    { name: 'Pet Sitting', icon: MdHouse },
    { name: 'Pet Walking', icon: MdDirectionsWalk },
    { name: 'Pet Taxi', icon: MdDirectionsCar },
  ];

  const petTypes = ['Dog', 'Cat', 'Rabbit', 'Bird', 'Other'];

  const handleSearch = (e) => {
    e.preventDefault();
    console.log({
      location,
      service: selectedService,
      petType: petType === 'Other' ? other : petType,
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
            <label>Location</label>
            <div className="location-input">
              <BiMapPin className="location-icon" />
              <input
                type="text"
                placeholder="City, State or Zip"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              />
              <button type="button" className="clear-btn">✕</button>
            </div>
          </div>

          <div className="form-group">
            <label>Animal type</label>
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

          {petType === 'Other' ?
            <div className="form-group">
              <label>Wich pet do you have?</label>
              <div className="pet-input">
              <input
                type="text"
                value={other}
                onChange={(e) => setOther(e.target.value)}
              />
              </div>
            </div>
            : null}

          <button type="submit" className="search-btn">
            Search
          </button>
        </form>
      </div>
    </section>
  );
}

export default SearchBar;