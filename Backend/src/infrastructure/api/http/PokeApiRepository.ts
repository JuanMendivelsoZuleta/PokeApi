import axios from "axios";
import { Pokemon } from "../../../domain/entities/pokemon.js";
import type { PokemonRepository } from "../../../domain/ports/PokemonRepository.js";


export class PokeApiRepository implements PokemonRepository {
  private readonly baseUrl = "https://pokeapi.co/api/v2/pokemon";

  async searchByName(type: string): Promise<Pokemon[]> {
    try {
      console.log(`🔍 Searching for: ${type}`);
      // Traemos lista completa (solo nombres)
      const response = await axios.get(
        "https://pokeapi.co/api/v2/pokemon?limit=1025"
      );

      const filtered = response.data.results.filter((pokemon: any) =>
        pokemon.name.startsWith(type.toLowerCase())
      );

      console.log(`✅ Found ${filtered.length} matches`);

      // Traemos detalles de cada pokemon encontrado
      const detailed = await Promise.all(
        filtered.slice(0, 10).map((p: any) =>
          axios.get(p.url)
        )
      );
      return detailed.map((res) => this.mapToPokemon(res.data));
    } catch (error) {
      console.error("❌ Error in searchByName:", error);
      return [];
    }
  }

  async findByName(name: string): Promise<Pokemon | null> {
    try {
      const response = await axios.get(`${this.baseUrl}/${name}`);
      return this.mapToPokemon(response.data);
    } catch (error) {
      return null;
    }
  }

  async findById(id: number): Promise<Pokemon | null> {
    try {
      const response = await axios.get(`${this.baseUrl}/${id}`);
      return this.mapToPokemon(response.data);
    } catch (error) {
      return null;
    }
  }

  async findRandom(): Promise<Pokemon | null> {
    try {
      const maxPokemon = 1025;
      const randomId =
        Math.floor(Math.random() * maxPokemon + 1)

      const response = await axios.get(`${this.baseUrl}/${randomId}`)

      return this.mapToPokemon(response.data);
    } catch (error) {
      return null;
    }
  }

  async findByType(type: string): Promise<Pokemon[]> {
    try {
      const response = await axios.get(
        `https://pokeapi.co/api/v2/type/${type}`
      );

      const pokemons = response.data.pokemon;

      return pokemons.map((p: any) => ({
        id: 0,
        name: p.pokemon.name,
        height: 0,
        weight: 0,
        types: [],
        stats: 0,
        image: "",
      }));
    } catch (error) {
      return [];
    }
  }

  private mapToPokemon(data: any): Pokemon {
    const stats = {
      hp: data.stats.find((s: any) => s.stat.name === "hp")?.base_stat || 0,
      attack: data.stats.find((s: any) => s.stat.name === "attack")?.base_stat || 0,
      defense: data.stats.find((s: any) => s.stat.name === "defense")?.base_stat || 0,
      speed: data.stats.find((s: any) => s.stat.name === "speed")?.base_stat || 0,
    };
    return {
      id: data.id,
      name: data.name,
      height: data.height,
      weight: data.weight,
      types: data.types.map((t: any) => t.type.name),
      image: data.sprites.front_default,
      stats,
    };
  }
}

