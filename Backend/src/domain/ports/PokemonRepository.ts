import { Pokemon } from "../entities/pokemon.js";

export interface PokemonRepository {
    findByName(name: string): Promise<Pokemon | null>;
    findByType(type: string): Promise<Pokemon[]>;
    findRandom(): Promise<Pokemon | null>;
    searchByName(type: string): Promise<Pokemon[]>;
}