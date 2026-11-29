import DestinationCard from './DestinationCard';

function DestinationList({ destinations, favorites, onToggleFavorite }) {
  return (
    <div className="destination-grid">
      {destinations.map((destination, index) => (
        <DestinationCard
          key={destination.id}
          destination={destination}
          index={index}
          isFavorite={favorites.includes(destination.id)}
          onToggleFavorite={() => onToggleFavorite(destination.id)}
        />
      ))}
    </div>
  );
}

export default DestinationList;
