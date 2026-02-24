import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:3000"
})

export const searchByName = async(query: string) => {
    const response = await api.get(`/pokemon?search=${query}`)
    return response.data;
}
export const getPokemonByName = async (name: string) => {
    const response = await api.get(`/pokemon/${name}`);
    return response.data;
};

export const getRandomPokemon = async () => {
    const response = await api.get(`/pokemon/random`);
    return response.data;
}