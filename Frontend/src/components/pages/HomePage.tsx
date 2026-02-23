import { useState } from "react";
import { getRandomPokemon } from "../../services/pokemonService";
import type { Pokemon } from "../../types/Pokemon";
import { PokemonCard } from "../molecules/PokemonCard";

export const HomePage = () => {
  const [pokemon, setPokemon] = useState<Pokemon | null>(null);

  const handleRandom = async () => {
    const data = await getRandomPokemon();
    setPokemon(data);
  };

  return (
    <div style={{ padding: 40 }}>
      <h1>Pokemon App</h1>

      <button onClick={handleRandom}>
        Get Random Pokemon
      </button>

      {pokemon && (
        <div style={{ marginTop: 20 }}>
          <PokemonCard pokemon={pokemon} />
        </div>
      )}
    </div>
  );
};