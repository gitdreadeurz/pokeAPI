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
    Box,
} from "@chakra-ui/react"
import { useNavigate } from "react-router-dom";

const PokeCard = ({ pokemon }) => {
    const navigate = useNavigate();

    

    const handleCardClick = () => {
        navigate(`/pokemon/${pokemon.id}`);
    };


    return (
        <Card
            onClick={handleCardClick}
            borderRadius="2xl"
            overflow="hidden"
            bg="gray.800"
            color="white"
            boxShadow="lg"
            transition="all 0.3s ease"
            _hover={{
                transform: "translateY(-8px) scale(1.02)",
                boxShadow: "2xl",
            }}
        >
            <CardHeader pb={2}>
                <Heading
                    size="md"
                    textTransform="capitalize"
                    bgGradient="linear(to-r, blue.300, purple.400)"
                    bgClip="text"
                >
                    {pokemon.frenchName || pokemon.name || "Pokémon inconnu"}
                </Heading>
            </CardHeader>

            <CardBody pt={2}>
                <Box
                    display="flex"
                    justifyContent="center"
                    alignItems="center"
                    minH="180px"
                    borderRadius="xl"
                    bg="gray.700"
                    position="relative"
                    overflow="hidden"
                >
                    {/* petit glow derrière l'image */}
                    <Box
                        position="absolute"
                        width="120px"
                        height="120px"
                        bg="radial-gradient(circle, rgba(255,255,255,0.15), transparent)"
                        borderRadius="full"
                    />

                    {pokemon.image && (
                        <img
                            src={pokemon.image}
                            alt={pokemon.frenchName || pokemon.name}
                            style={{
                                maxWidth: "140px",
                                maxHeight: "140px",
                                zIndex: 1,
                                transition: "transform 0.3s ease",
                            }}
                        />
                    )}
                </Box>
            </CardBody>
        </Card>
    );
};

export default PokeCard;