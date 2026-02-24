import { useState } from "react";
import { getRandomPokemon } from "../../services/pokemonService";
import type { Pokemon } from "../../types/Pokemon";
import { PokemonCard } from "../molecules/PokemonCard";
import { SearchBar } from "../molecules/SearchBar";
import { searchByName } from "../../services/pokemonService";

export const HomePage = () => {
   // 🔹 Estado para búsqueda (lista)
  const [pokemon, setPokemons] = useState<Pokemon[]>([]);
  // 🔹 Estado para random (uno solo)
  const [randomPokemon, setRandomPokemon] = useState<Pokemon | null> (null);

  const handleRandom = async () => {
    const data = await getRandomPokemon();
    setRandomPokemon(data);
  };
  const handleSearch= async (query: string) =>{
    if (!query){
      setPokemons([]);
      return;
    }
    const data = await searchByName(query);
    setPokemons(data);
  }

 return (
    <div style={{ padding: 40 }}>
      <h1>Pokemon Search</h1>

      <SearchBar onSearch={handleSearch} />

      <div
        style={{
          marginTop: 20,
          display: "flex",
          gap: 20,
          flexWrap: "wrap",
        }}
      >
        {pokemon.map((pokemon) => (
          <PokemonCard key={pokemon.id} pokemon={pokemon} />
        ))}
      </div>

      <div style={{ marginTop: 40 }}>
        <h1>Pokemon App</h1>

        <button onClick={handleRandom}>
          Get Random Pokemon
        </button>

        {randomPokemon && (
          <div style={{ marginTop: 20 }}>
            <PokemonCard pokemon={randomPokemon} />
          </div>
        )}
      </div>
    </div>
  );
};