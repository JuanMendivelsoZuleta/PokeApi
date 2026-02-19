import { error } from "node:console";
import { Pokemon } from "../../domain/entities/pokemon.js";
import {type PokemonRepository } from "../../domain/ports/PokemonRepository.js";

export class pokemonRepository{
    constructor(private readonly pokemonRepository: PokemonRepository){};
    
    async execute(): Promise<Pokemon>{
        const pokemon = await this.pokemonRepository.findRandom();

        if (!pokemon){
            throw new Error("Could not retrieve random Pokemon");
        }
        return pokemon;
    }
}
