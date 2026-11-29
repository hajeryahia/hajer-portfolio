import { useMemo, useState } from 'react';
import DestinationList from './components/DestinationList';
import AddDestinationModal from './components/AddDestinationModal';
import './App.css';

const initialDestinations = [
  { id: 1, title: 'Santorini, Grèce', description: 'Des villages blancs accrochés aux falaises et le bleu infini de la mer Égée.', price: 850, rating: 5, image: 'https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?auto=format&fit=crop&w=1100&q=85', tag: 'Méditerranée' },
  { id: 2, title: 'Bali, Indonésie', description: 'Rizières émeraude, temples paisibles et plages bordées de palmiers.', price: 1200, rating: 4, image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1100&q=85', tag: 'Nature' },
  { id: 3, title: 'Paris, France', description: 'Flâneries au bord de la Seine, petites adresses et belles façades.', price: 650, rating: 4, image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1100&q=85', tag: 'City break' },
];

function App() {
  const [destinations, setDestinations] = useState(initialDestinations);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');
  const [showModal, setShowModal] = useState(false);
  const [favorites, setFavorites] = useState([]);

  const filteredDestinations = useMemo(() => destinations.filter((destination) => {
    const matchesSearch = `${destination.title} ${destination.description} ${destination.tag || ''}`.toLowerCase().includes(searchTerm.trim().toLowerCase());
    const matchesFilter = activeFilter === 'all'
      || (activeFilter === 'top' && destination.rating === 5)
      || (activeFilter === 'budget' && destination.price <= 700);
    return matchesSearch && matchesFilter;
  }), [destinations, searchTerm, activeFilter]);

  const handleAddDestination = (destination) => setDestinations((items) => [destination, ...items]);
  const toggleFavorite = (id) => setFavorites((items) => items.includes(id) ? items.filter((item) => item !== id) : [...items, id]);

  return (
    <main className="site-shell">
      <header className="topbar">
        <a className="brand" href="#home" aria-label="Escapade accueil">
          <span className="brand-mark">é.</span>
          <span>escapade<span className="brand-period">.</span></span>
        </a>
        <nav className="main-nav" aria-label="Navigation principale">
          <a className="nav-active" href="#destinations">Destinations</a>
          <a href="#inspiration">Inspiration</a>
          <a href="#about">Notre carnet</a>
        </nav>
        <button className="nav-add" onClick={() => setShowModal(true)}>＋ <span>Ajouter un lieu</span></button>
      </header>

      <section className="hero" id="home">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-line" /> LE GOÛT DU DÉTOUR</p>
          <h1>Le monde est<br /><em>à votre portée.</em></h1>
          <p className="hero-description">Des lieux qui restent en tête, des horizons à découvrir. Composez votre prochain départ, une destination à la fois.</p>
          <a className="hero-link" href="#destinations">Explorer le carnet <span>↘</span></a>
          <div className="hero-note"><span className="note-star">✳</span><span>Un peu plus loin,<br />un peu plus libre.</span></div>
        </div>
        <div className="hero-visual">
          <img src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1500&q=90" alt="Lac alpin entouré de montagnes" />
          <div className="photo-caption"><span>01 / 03</span><span>Les grands espaces, autrement</span></div>
          <div className="hero-stamp">TAKE<br />THE<br /><i>SCENIC</i><br />ROUTE</div>
        </div>
        <div className="hero-index">01 <span>—</span> 03</div>
      </section>

      <section className="destinations-section" id="destinations">
        <div className="section-heading">
          <div>
            <p className="eyebrow">VOTRE PROCHAINE HISTOIRE</p>
            <h2>Les destinations <em>à vivre.</em></h2>
          </div>
          <p className="section-aside">Une sélection de coins du monde<br />qui donnent envie de faire sa valise.</p>
        </div>

        <div className="collection-tools">
          <div className="search-wrap">
            <span className="search-icon">⌕</span>
            <input aria-label="Rechercher une destination" type="search" placeholder="Une ville, un pays, une envie..." value={searchTerm} onChange={(event) => setSearchTerm(event.target.value)} />
            <kbd>↵</kbd>
          </div>
          <div className="filter-group" aria-label="Filtres de destinations">
            <button className={activeFilter === 'all' ? 'filter-chip selected' : 'filter-chip'} onClick={() => setActiveFilter('all')}>Tout voir <span>{destinations.length}</span></button>
            <button className={activeFilter === 'top' ? 'filter-chip selected' : 'filter-chip'} onClick={() => setActiveFilter('top')}>Coups de cœur</button>
            <button className={activeFilter === 'budget' ? 'filter-chip selected' : 'filter-chip'} onClick={() => setActiveFilter('budget')}>Petit budget</button>
          </div>
        </div>

        <div className="results-line">
          <span>{String(filteredDestinations.length).padStart(2, '0')} <span className="muted">DESTINATIONS</span></span>
          <button className="text-add" onClick={() => setShowModal(true)}>Proposer une destination <span>↗</span></button>
        </div>

        <DestinationList destinations={filteredDestinations} favorites={favorites} onToggleFavorite={toggleFavorite} />
        {filteredDestinations.length === 0 && <div className="empty-state"><span>⌕</span><h3>Aucun horizon trouvé.</h3><p>Essayez un autre mot ou changez de filtre.</p><button onClick={() => { setSearchTerm(''); setActiveFilter('all'); }}>Réinitialiser la recherche</button></div>}
      </section>

      <section className="closing-note" id="inspiration">
        <span className="closing-symbol">✳</span>
        <p>« On ne revient jamais tout à fait<br />de là où l'on est allé. »</p>
        <span className="closing-small">GARDEZ UNE PLACE POUR L'IMPRÉVU</span>
      </section>

      <footer className="footer" id="about">
        <a className="brand footer-brand" href="#home"><span className="brand-mark">é.</span><span>escapade<span className="brand-period">.</span></span></a>
        <span>Un carnet ouvert sur le monde.</span>
        <span>FAIT POUR LES CURIEUX DE L'HORIZON · 2026</span>
      </footer>

      <AddDestinationModal show={showModal} handleClose={() => setShowModal(false)} handleAdd={handleAddDestination} />
    </main>
  );
}

export default App;
