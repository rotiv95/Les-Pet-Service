import React from 'react';
import Header from '../components/header';
import SearchBar from '../components/searchBar';
import './home.css';

function Home() {
  return (
    <div className="home">
      <Header />
      <SearchBar />
      
      <section className="hero">
        <div className="hero-content">
          <h1>Bem-vindo ao WePet4You</h1>
          <p>Encontre os melhores cuidados para o seu animal de estimação</p>
        </div>
      </section>
    </div>
  );
}

export default Home;
