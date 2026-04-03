import {
    Card,
    CardBody,
    Box,
    Heading,
    Image,
    Text,
    VStack,
    HStack,
    Badge,
    Divider,
    Progress,
    SimpleGrid,
    Grid,
    GridItem,
    Tooltip,
} from "@chakra-ui/react"

// Type colors for badges
const typeColors = {
    normal: { bg: "#A8A878", color: "white" },
    fire: { bg: "#F08030", color: "white" },
    water: { bg: "#6890F0", color: "white" },
    plant: { bg: "#78C850", color: "white" },
    electric: { bg: "#F8D030", color: "black" },
    ice: { bg: "#98D8D8", color: "black" },
    fighting: { bg: "#C03028", color: "white" },
    poison: { bg: "#A040A0", color: "white" },
    ground: { bg: "#E0C068", color: "black" },
    flying: { bg: "#A890F0", color: "white" },
    psychic: { bg: "#F85888", color: "white" },
    bug: { bg: "#A8B820", color: "white" },
    rock: { bg: "#B8A038", color: "white" },
    ghost: { bg: "#705898", color: "white" },
    dragon: { bg: "#7038F8", color: "white" },
    dark: { bg: "#705848", color: "white" },
    steel: { bg: "#B8B8D0", color: "black" },
    fairy: { bg: "#EE99AC", color: "black" },
    grass: { bg: "#78C850", color: "white" },
};

const PokemonDetailCard = ({ pokemon, evolution }) => {
    if (!pokemon) return null;

    const primaryType = pokemon.types[0]?.type.name || "normal";
    const typeColor = typeColors[primaryType] || typeColors.normal;

    // Calculate stat color based on value
    const getStatColor = (value) => {
        if (value >= 100) return "green.500";
        if (value >= 80) return "blue.500";
        if (value >= 60) return "yellow.500";
        if (value >= 40) return "orange.500";
        return "red.500";
    };

    return (
        <Box maxW="600px" mx="auto" mt={8} mb={8}>
            <Card
                borderRadius="xl"
                overflow="hidden"
                boxShadow="0 10px 40px rgba(0,0,0,0.1)"
                bg="white"
            >
                {/* Header with gradient */}
                <Box
                    background={`linear-gradient(135deg, ${typeColor.bg} 0%, ${typeColor.bg}dd 100%)`}
                    py={8}
                    px={6}
                    textAlign="center"
                    color={typeColor.color}
                >
                    <Text fontSize="lg" opacity={0.9} mb={2}>
                        Pokédex #{pokemon.id}
                    </Text>
                    <Heading size="2xl" textTransform="capitalize" mb={3}>
                        {pokemon.frenchName}
                    </Heading>
                    <HStack spacing={3} justify="center">
                        {pokemon.types.map((type) => (
                            <Tooltip key={type.type.name} label={type.type.name}>
                                <Badge
                                    px={3}
                                    py={1}
                                    borderRadius="full"
                                    bg={typeColors[type.type.name]?.bg || typeColors.normal.bg}
                                    color={typeColors[type.type.name]?.color || typeColors.normal.color}
                                    fontSize="sm"
                                    fontWeight="bold"
                                    textTransform="capitalize"
                                >
                                    {type.type.name}
                                </Badge>
                            </Tooltip>
                        ))}
                    </HStack>
                </Box>

                <CardBody py={8} px={6}>
                    {/* Image Section */}
                    <Box
                        bg="linear-gradient(to bottom, #f7fafc 0%, #edf2f7 100%)"
                        py={12}
                        borderRadius="lg"
                        mb={8}
                        display="flex"
                        justifyContent="center"
                        alignItems="center"
                        minH="250px"
                    >
                        <Image
                            src={pokemon.sprites.other["official-artwork"].front_default}
                            alt={pokemon.frenchName}
                            maxH="200px"
                            maxW="200px"
                            objectFit="contain"
                        />
                    </Box>

                    {/* Abilities Section */}
                    {pokemon.abilities && pokemon.abilities.length > 0 && (
                        <>
                            <Box mb={6}>
                                <Heading size="sm" mb={3}>Capacités</Heading>
                                <HStack spacing={2} flexWrap="wrap" gap={2}>
                                    {pokemon.abilities.map((ability) => (
                                        <Badge
                                            key={ability.ability.name}
                                            px={3}
                                            py={2}
                                            borderRadius="md"
                                            bg="purple.100"
                                            color="purple.800"
                                            fontWeight="bold"
                                            textTransform="capitalize"
                                        >
                                            {ability.ability.name.replace("-", " ")}
                                        </Badge>
                                    ))}
                                </HStack>
                            </Box>
                            <Divider my={6} />
                        </>
                    )}

                    {/* Basic Info */}
                    <Grid templateColumns="1fr 1fr" gap={4} mb={6}>
                        <Box>
                            <Text fontSize="sm" color="gray.500" mb={1}>Taille</Text>
                            <Text fontSize="lg" fontWeight="bold">
                                {(pokemon.height / 10).toFixed(1)} m
                            </Text>
                        </Box>
                        <Box>
                            <Text fontSize="sm" color="gray.500" mb={1}>Poids</Text>
                            <Text fontSize="lg" fontWeight="bold">
                                {(pokemon.weight / 10).toFixed(1)} kg
                            </Text>
                        </Box>
                    </Grid>

                    <Divider my={6} />

                    {/* Stats Section */}
                    <Box>
                        <Heading size="sm" mb={4}>Statistiques</Heading>
                        <VStack spacing={4} align="stretch">
                            {pokemon.stats.map((stat) => (
                                <Box key={stat.stat.name}>
                                    <HStack justify="space-between" mb={2}>
                                        <Text
                                            fontSize="sm"
                                            fontWeight="bold"
                                            textTransform="capitalize"
                                            minW="80px"
                                        >
                                            {stat.stat.name === "hp" ? "HP" : stat.stat.name.slice(0, 3).toUpperCase()}
                                        </Text>
                                        <Text fontSize="sm" fontWeight="bold" color="gray.600">
                                            {stat.base_stat}/150
                                        </Text>
                                    </HStack>
                                    <Progress
                                        value={stat.base_stat}
                                        max={150}
                                        colorScheme={getStatColor(stat.base_stat).split(".")[0]}
                                        borderRadius="full"
                                        h="8px"
                                    />
                                </Box>
                            ))}
                        </VStack>
                    </Box>

                    {/* Additional Info */}
                    {pokemon.base_experience !== undefined && (
                        <>
                            <Divider my={6} />
                            <HStack justify="space-around">
                                <VStack spacing={2} align="center">
                                    <Text fontSize="sm" color="gray.500">Exp Base</Text>
                                    <Text fontSize="lg" fontWeight="bold">
                                        {pokemon.base_experience}
                                    </Text>
                                </VStack>
                            </HStack>
                        </>
                    )}
                </CardBody>
            </Card>
            {evolution && evolution.length > 0 && (
                <>
                    <Divider my={6} />
                    <Box>
                        <Heading size="sm" mb={4}>Évolutions</Heading>
                        <SimpleGrid columns={evolution.length} spacing={4}>
                            {evolution.map((evo) => (
                                <VStack key={evo.name} spacing={2} align="center">
                                    <Image
                                        src={evo.image}
                                        alt={evo.name}
                                        boxSize="80px"
                                        objectFit="contain"
                                    />
                                    <Text
                                        fontSize="sm"
                                        fontWeight="bold"
                                        textTransform="capitalize"
                                    >
                                        {evo.name}
                                    </Text>
                                </VStack>
                            ))}
                        </SimpleGrid>
                    </Box>
                </>
            )}
        </Box>
    );
};

export default PokemonDetailCard;
