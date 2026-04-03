import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { getPokemonById } from "../services/pokeAPI";
import { getPokemonFrenchName } from "../services/pokeAPI";
import { getEvolutionById } from "../services/pokeAPI";
import { Spinner, Alert, AlertIcon } from "@chakra-ui/react";
import PokemonDetailCard from "../components/PokemonDetailCard";

const PokePage = () => {
    const { id } = useParams();
    const [pokemon, setPokemon] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [evolution, setEvolution] = useState(null); 
    

    const fetchMovieById = async () => {
        try {
            const response = await getPokemonById(id);
            const result = response.data;
            const frenchName = await getPokemonFrenchName(result.name);
            setPokemon({ ...result, frenchName });
        } catch (error) {
            console.error(error);
            setError(error);
        } finally {
            setLoading(false);
        }
    }

    const fetchEvolution = async () => {
    try {
        // 1. Récupère la species du pokémon pour avoir l'URL de sa chaîne d'évolution
        const speciesResponse = await fetch(`https://pokeapi.co/api/v2/pokemon-species/${id}`);
        const speciesData = await speciesResponse.json();

        // 2. Extrait l'ID de la chaîne d'évolution depuis l'URL
        const evolutionChainId = speciesData.evolution_chain.url.split('/').slice(-2, -1)[0];

        // 3. Récupère la vraie chaîne d'évolution
        const response = await getEvolutionById(evolutionChainId);

        const extractEvolutions = (chain) => {
            if (!chain) return [];
            const pokeId = chain?.species?.url?.split('/')?.slice(-2, -1)?.[0];
            return [
                { 
                    ...chain.species, 
                    image: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${pokeId}.png` 
                },
                ...extractEvolutions(chain.evolves_to[0])
            ];
        };

        setEvolution(extractEvolutions(response.data.chain));
    } catch (error) {
        console.error(error);
    }
};





    useEffect(() => {
        fetchMovieById();
        fetchEvolution();
    }, []);

    if (loading) {
        return <Spinner
            thickness='4px'
            speed='0.65s'
            emptyColor='gray.200'
            color='blue.500'
            size='xl'
            style={{ display: "block", margin: "0 auto", marginTop: "250px" }}
        />;
    }

    if (error) {
        return (
            <Alert status="error">
                <AlertIcon />
                Erreur: Pokémon non trouvé
            </Alert>
        );
    }

    return <PokemonDetailCard pokemon={pokemon} evolution={evolution} />;
}

export default PokePage;