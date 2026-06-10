// import { useState } from "react";
// import api from "../api";

// const CardList = () => {
//   const [cards, setCards] = useState([]);

//   const fetchCards = async () => {
//     try {
//       const response = await api.get("/cards");
//       setCards(response.data.cards);
//     } catch (error) {
//       console.error("Error fetching cards", error);
//     }
//   };
// };

function PokemonCard({ card }) {
  return (
    <div className="pokemon-card">
      <img src={card.image} alt={card.name} />

      <div className="card-content">
        <h3>{card.name}</h3>

        <p>{card.rarity}</p>

        {/*
        ========================================
        FUTURE BACKEND DATA
        ========================================

        card.hp
        card.type
        card.price
        card.set
        card.artist

        */}
      </div>
    </div>
  );
}

export default PokemonCard;
