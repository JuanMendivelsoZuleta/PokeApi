import express from "express";
import cors from "cors";
import { PokemonController } from "./infrastructure/controller/PokemonController.js";
import { PokeApiRepository } from "./infrastructure/api/http/PokeApiRepository.js";
import { GetPokemonByName } from "./application/uses-cases/GetPokemonByName.js";
import { GetRandomPokemon } from "./application/uses-cases/GetRandomPokemon.js";

const app = express();
app.use(cors());
app.use(express.json());

//Infrastructure 
const pokemonReposity = new PokeApiRepository();

// Application
const getPokemonByName = new GetPokemonByName(pokemonReposity);
const getRandomPokemon = new GetRandomPokemon(pokemonReposity);

// Controller 
const pokemonController = new PokemonController(
    getPokemonByName,
    getRandomPokemon
)

//Routes

app.get(
    "/pokemon/random",
    pokemonController.getRandom.bind(pokemonController)
)
app.get(
    "/pokemon/:name",
    pokemonController.getByName.bind(pokemonController)
)


const PORT = 3000;

app.listen(PORT, () =>{
    console.log(`🚀 Server running on http://localhost:${PORT}`)
});