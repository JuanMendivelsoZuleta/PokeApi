import type { Request, Response } from "express";
import { GetPokemonByName } from "../../application/uses-cases/GetPokemonByName.js";
import { GetRandomPokemon } from "../../application/uses-cases/GetRandomPokemon.js";

export class PokemonController {
    constructor(
        private readonly getPokemonByName: GetPokemonByName,
        private readonly getRandomPokemon: GetRandomPokemon
    ) {}

    async  getByName(req: Request, res: Response): Promise<void> {
        try {
            const { name } = req.params;
            if(!name || typeof name !== "string"){
                res.status(400).json({massage: "Invalid pokemon name"})
                return;
            }
            const pokemon = await this.getPokemonByName.execute(name);

            if(!pokemon){
                res.status(404).json({message: "pokemon not found"});
                return;
            }

            res.status(200).json(pokemon);
        } catch (error){
            res.status(400).json({message: (error as Error).message});
        }
    }

    async getRandom(req: Request, res: Response): Promise<void> {
        try {
            const pokemon = await this.getRandomPokemon.execute();
            res.status(200).json(pokemon);
        }catch (error){
            res.status(500).json({ message: "Internal server error" });
        }
    }
}