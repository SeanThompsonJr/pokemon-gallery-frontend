import { useState, useEffect } from "react";
import SearchBar from "./components/SearchBar.jsx";
import CardGrid from "./components/CardGrid";
import "./App.css";
import api from "./api.js";
function App() {
  const [cards, setCards] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchCards = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/cards/");

      setCards(response.data);
      /*
      ========================================
      BACKEND API CALL GOES HERE
      ========================================

      Example Flask/FastAPI endpoint:

      GET /api/cards

      const response = await fetch(
        `http://localhost:5000/api/cards?search=${searchTerm}`
      );

      
      const data = await response.json();
      setCards(data);

      */

      // Temporary mock data
      // setCards([
      //   {
      //     id: 1,
      //     name: "Charizard",
      //     image: "https://images.pokemontcg.io/base1/4_hires.png",
      //     rarity: "Rare Holo",
      //   },
      //   {
      //     id: 2,
      //     name: "Blastoise",
      //     image: "https://images.pokemontcg.io/base1/2_hires.png",
      //     rarity: "Rare Holo",
      //   },
      // ]);
    } catch (err) {
      setError("Failed to load cards");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCards();
  }, []);

  return (
    <div className="app">
      <header className="header">
        <h1>Pokémon Card Gallery</h1>

        <SearchBar
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          onSearch={fetchCards}
        />
      </header>

      {loading && <h2>Loading...</h2>}

      {error && <h2>{error}</h2>}

      {!loading && !error && <CardGrid cards={cards} />}
    </div>
  );
}

export default App;
