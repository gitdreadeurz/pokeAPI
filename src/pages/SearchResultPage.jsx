import { useSearchParams } from "react-router-dom";
import { searchPokemon } from "../services/pokeAPI";
import { useEffect, useState } from "react";
import PokemonDetailCard from "../components/PokemonDetailCard";
import {
    Box,
    Flex,
    Text,
    Heading,
    Spinner,
    Center,
    VStack,
} from "@chakra-ui/react";

const SearchResultPage = () => {
    const [pokemon, setPokemon] = useState(null);
    const [loading, setLoading] = useState(true);
    const [searchQuery] = useSearchParams();
    const query = searchQuery.get("query");

    const fetchPokemon = async (query) => {
        try {
            setLoading(true);
            const response = await searchPokemon(query);
            setPokemon(response.data);
        } catch (error) {
            console.error("Erreur lors de la recherche du Pokemon", error);
            setPokemon(null);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchPokemon(query);
    }, [query]);

    return (
        <Box minH="100vh" bg="gray.50" px={6} py={10}>
            <Box maxW="900px" mx="auto">

                {/* Titre */}
                <Heading
                    as="h1"
                    fontSize={{ base: "2xl", md: "3xl" }}
                    fontWeight="800"
                    color="red.600"
                    mb={2}
                    fontFamily="'Trebuchet MS', sans-serif"
                >
                    Résultats de recherche
                </Heading>

                {/* Sous-titre avec le terme recherché */}
                {query && (
                    <Text color="gray.500" fontSize="sm" mb={8}>
                        Recherche pour{" "}
                        <Text as="span" fontWeight="700" color="gray.700">
                            "{query}"
                        </Text>
                    </Text>
                )}

                {/* Contenu */}
                {loading ? (
                    <Center py={20}>
                        <VStack spacing={4}>
                            <Spinner
                                size="xl"
                                color="red.500"
                                thickness="4px"
                                speed="0.7s"
                            />
                            <Text color="gray.400" fontSize="sm">Chargement...</Text>
                        </VStack>
                    </Center>
                ) : pokemon ? (
                        <PokemonDetailCard pokemon={pokemon}/>
                ) : (
                    <Center py={20}>
                        <VStack spacing={3}>
                            <Text fontSize="4xl">😕</Text>
                            <Text fontWeight="700" fontSize="lg" color="gray.700">
                                Pokémon non trouvé
                            </Text>
                            <Text fontSize="sm" color="gray.400">
                                Essaie avec le nom anglais exact, ex : <Text as="span" fontStyle="italic">pikachu</Text>
                            </Text>
                        </VStack>
                    </Center>
                )}
            </Box>
        </Box>
    );
};

export default SearchResultPage;
