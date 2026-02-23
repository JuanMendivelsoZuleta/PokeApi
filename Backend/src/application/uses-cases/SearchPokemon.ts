import type{ PokemonRepository } from "../../domain/ports/PokemonRepository.js";
import { Pokemon } from "../../domain/entities/pokemon.js";

export class SearchPokemon {
  constructor(private readonly repository: PokemonRepository) {}

  async execute(query: string): Promise<Pokemon[]> {
    if (!query) return [];

    return this.repository.searchByName(query);
  }
}