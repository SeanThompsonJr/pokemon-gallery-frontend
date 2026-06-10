import PokemonCard from "./PokemonCard";

function CardGrid({ cards }) {
  return (
    <div className="card-grid">
      {cards.map((card) => (
        <PokemonCard key={card.id} card={card} />
      ))}
    </div>
  );
}

export default CardGrid;
