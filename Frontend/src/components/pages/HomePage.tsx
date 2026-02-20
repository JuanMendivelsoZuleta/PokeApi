import { useState } from "react";
import { getRandomPokemon } from "../../services/pokemonService";
import { Button } from "../atoms/ButtonRandomPokemon";

export const HomePage = () => {
    const [pokemon, setPokemon] = useState<any>(null);

    const handleRandom = async () => {
        console.log("Click detected");
        const data = await getRandomPokemon();
        console.log(data);
        setPokemon(data);
    };

    return( 
        <div style={{ padding: 40}}>
            <h1>Pokemon App</h1>

            <Button onClick={handleRandom}>
                Get random Pokemon
            </Button>

            {pokemon && (
                <div style={{ marginTop: 20}}>
                    <h2>{pokemon.name}</h2>
                    <img src={pokemon.image} alt={pokemon.name} />
                </div>
            )}
        </div>
    )
}