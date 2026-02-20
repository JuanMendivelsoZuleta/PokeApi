import { Pokemon } from "../../domain/entities/pokemon.js";
import type { PokemonRepository } from "../../domain/ports/PokemonRepository.js";

export class GetPokemonByName {
    constructor (private readonly pokemonRepository: PokemonRepository){}

    async execute(name: String): Promise<Pokemon | null>{
    if (!name || name.trim().length === 0) {
        throw new Error("Pokemon name is required");
    }

    const pokemon = await this.pokemonRepository.findByName(name.toLowerCase());

    if (!pokemon){
        return null
    }

    return pokemon; 
    }
}