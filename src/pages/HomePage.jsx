import { getAllPokemon, getPokemonFrenchName, getPokemonById } from "../services/pokeAPI";
import { useState, useEffect } from "react";
import {
    Card,
    CardBody,
    CardHeader,
    Text,
    Heading,
    SimpleGrid,
    Spinner,
    Alert,
    AlertIcon,
    Button,
    Box,
    Flex,
    Center,
} from "@chakra-ui/react"
import PokeCard from "../components/pokeCard";
import { useNavigate, useParams } from "react-router-dom";

const HomePage = () => {
    const [pokemon, setPokemon] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [page, setPage] = useState(1);
    const limit = 20;
    const [count, setCount] = useState(0);
    const maxPokemon = 150;
    const { id } = useParams();

    

    const fetchPokemon = async () => {
        setLoading(true);
        setError(null);

        try {
            const response = await getAllPokemon(page, limit);
            const results = response.data.results;
            setCount(response.data.count);
            // On lance tous les appels en parallèle avec Promise.all
            const pokemonWithFrenchNames = await Promise.all(
                results.map(async (p) => {
                        const id = p.url.slice(-2, -1)[0];

                    return {
                        ...p,
                        id,
                        frenchName: await getPokemonFrenchName(p.name),
                        image: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`
                    };
                })
            );
            setPokemon(pokemonWithFrenchNames);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };
    
    

    useEffect(() => {
        fetchPokemon();
    }, [page]);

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
                {error}
            </Alert>
        );
    }

    return (<>
        <Heading
            textAlign="center"
            mb={10}
            fontSize={{ base: "3xl", md: "4xl", lg: "5xl" }}
            fontWeight="extrabold"
            bgGradient="linear(to-r, blue.400, purple.500, pink.400)"
            bgClip="text"
            letterSpacing="tight"
        >
            Pokédex
        </Heading>
        <Box
            maxW="600px"
            mx="auto"
            mb={6}
            p={4}
            borderRadius="xl"
            bg="gray.800"
            color="white"
            boxShadow="lg"
        >
            <Flex alignItems="center" justifyContent="space-between">
                <Text fontWeight="medium">
                    Page {page} sur {Math.ceil(maxPokemon / limit)}
                </Text>

                <Flex gap={2}>
                    <Button
                        onClick={() => setPage(page - 1)}
                        isDisabled={page === 1}
                        colorScheme="blue"
                        variant="outline"
                        _hover={{ transform: "scale(1.05)" }}
                    >
                        Précédent
                    </Button>

                    <Button
                        onClick={() => setPage(page + 1)}
                        isDisabled={(page * limit) > count}
                        colorScheme="pink"
                        variant="outline"
                        _hover={{ transform: "scale(1.05)" }}
                    >
                        Suivant
                    </Button>
                </Flex>
            </Flex>
        </Box>
        <SimpleGrid columns={3} spacing={4} padding={4} >
            {pokemon.map((p) => (
                <PokeCard key={p.name} pokemon={p}/>
            ))}
        </SimpleGrid>
        <Box
            maxW="600px"
            mx="auto"
            mb={6}
            p={4}
            borderRadius="xl"
            bg="gray.800"
            color="white"
            boxShadow="lg"
        >
            <Flex alignItems="center" justifyContent="space-between">
                <Text fontWeight="medium">
                    Page {page} sur {Math.ceil(maxPokemon / limit)}
                </Text>

                <Flex gap={2}>
                    <Button
                        onClick={() => setPage(page - 1)}
                        isDisabled={page === 1}
                        colorScheme="blue"
                        variant="outline"
                        _hover={{ transform: "scale(1.05)" }}
                    >
                        Précédent
                    </Button>

                    <Button
                        onClick={() => setPage(page + 1)}
                        isDisabled={(page * limit) >= maxPokemon}
                        colorScheme="pink"
                        variant="outline"
                        _hover={{ transform: "scale(1.05)" }}
                    >
                        Suivant
                    </Button>
                </Flex>
            </Flex>
        </Box>
    </>)
}

export default HomePage;