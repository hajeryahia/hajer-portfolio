function DestinationCard({ destination, index, isFavorite, onToggleFavorite }) {
  return (
    <article className={`destination-card ${index === 0 ? 'featured-card' : ''}`}>
      <div className="card-image-wrap">
        <img className="destination-image" src={destination.image} alt={destination.title} loading="lazy" />
        <span className="card-number">{String(index + 1).padStart(2, '0')}</span>
        <button className={`favorite-button ${isFavorite ? 'is-favorite' : ''}`} onClick={onToggleFavorite} aria-label={isFavorite ? 'Retirer des favoris' : 'Ajouter aux favoris'} aria-pressed={isFavorite}>{isFavorite ? '♥' : '♡'}</button>
        <span className="image-tag">{destination.tag || 'À découvrir'}</span>
      </div>
      <div className="card-content">
        <div className="card-title-row">
          <h3>{destination.title}</h3>
          <span className="rating"><span>★</span> {destination.rating}.0</span>
        </div>
        <p className="card-description">{destination.description}</p>
        <div className="card-bottom">
          <div><span className="price-label">À PARTIR DE</span><p className="price">{Number(destination.price).toLocaleString('fr-FR')} <small>€ <span>/ pers.</span></small></p></div>
          <span className="card-arrow" aria-hidden="true">↗</span>
        </div>
      </div>
    </article>
  );
}

export default DestinationCard;
