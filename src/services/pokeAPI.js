import axios from "axios";

export const client = axios.create({
    baseURL: "https://pokeapi.co/api/v2/",
    params: {
        language: "fr-FR"
    }
});

// Récupère le nom français d'un pokémon via son nom anglais
export const getPokemonFrenchName = async (name) => {
    try {
        const response = await client.get(`https://pokeapi.co/api/v2/pokemon-species/${name}/`);
        const frenchName = response.data.names.find(
            (n) => n.language.name === "fr"
        );
        return frenchName ? frenchName.name : name; // fallback sur le nom anglais si pas trouvé
    } catch (error) {
        console.error("Erreur lors de la récupération du nom français:", name, error);
        return name; // fallback sur le nom anglais en cas d'erreur
    }
};

export const getAllPokemon = async (page = 1, limit = 20) => {
    try {
        return await client.get("pokemon", { params: { limit, offset: (page - 1) * limit } });
    } catch (error) {
        console.error("Erreur lors de la recuperation des Pokemon", error);
    }
};

export const getPokemonById = async (id) => {
    try {
        return await client.get(`pokemon/${id}`);
    } catch (error) {
        console.error("Erreur lors de la recuperation du Pokemon", error);
    }
}

export const getEvolutionById = async (id) => {
    try {await client.get(`evolution-chain/${id}`);
    } catch (error) {
        console.error("Erreur lors de la recuperation de l'évolution", error);
    }
}

export const searchPokemon = async (query, ) => {
    try {await client.get(`pokemon/${query.toLowerCase().trim()}`);
    } catch (error) {
        console.error("Erreur lors de la recherche du Pokemon", error);
    }
}