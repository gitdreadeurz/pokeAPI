import { useNavigate } from "react-router-dom";
import {
    Box,
    Flex,
    Input,
    Button,
    InputGroup,
    InputRightElement,
    Text,
    HStack,
    Icon,
} from "@chakra-ui/react";
import { FiSearch } from "react-icons/fi";
import { useState } from "react";

const NavBar = () => {
    const navigate = useNavigate();
    const [query, setQuery] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        if (query.trim()) {
            navigate(`/search?query=${query.trim()}`);
        }
    };

    return (
        <Box
            as="nav"
            bg="red.600"
            px={6}
            py={3}
            boxShadow="0 4px 12px rgba(0,0,0,0.3)"
            position="sticky"
            top={0}
            zIndex={100}
        >
            <Flex align="center" justify="space-between" maxW="1200px" mx="auto">

                {/* Logo / Accueil */}
                <HStack spacing={3} onClick={() => navigate("/home")} cursor="pointer" _hover={{ opacity: 0.85 }} transition="opacity 0.2s">
                    <Box
                        w="36px"
                        h="36px"
                        borderRadius="full"
                        bg="white"
                        border="3px solid"
                        borderColor="gray.800"
                        position="relative"
                        overflow="hidden"
                        flexShrink={0}
                    >
                        {/* Pokéball icon */}
                        <Box position="absolute" top={0} left={0} right={0} h="50%" bg="red.500" />
                        <Box position="absolute" bottom={0} left={0} right={0} h="50%" bg="white" />
                        <Box position="absolute" top="50%" left="50%" transform="translate(-50%, -50%)" w="100%" h="2px" bg="gray.800" />
                        <Box position="absolute" top="50%" left="50%" transform="translate(-50%, -50%)" w="10px" h="10px" borderRadius="full" bg="white" border="2px solid" borderColor="gray.800" />
                    </Box>
                    <Text
                        fontWeight="800"
                        fontSize="xl"
                        color="white"
                        letterSpacing="wide"
                        fontFamily="'Trebuchet MS', sans-serif"
                        textShadow="1px 1px 3px rgba(0,0,0,0.4)"
                    >
                        Pokédex
                    </Text>
                </HStack>

                {/* Barre de recherche */}
                <Box as="form" onSubmit={handleSubmit} w={{ base: "60%", md: "40%" }}>
                    <InputGroup size="md">
                        <Input
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="Rechercher un Pokémon..."
                            bg="white"
                            color="gray.800"
                            borderRadius="full"
                            border="2px solid"
                            borderColor="gray.800"
                            _placeholder={{ color: "gray.400", fontSize: "sm" }}
                            _focus={{
                                borderColor: "yellow.400",
                                boxShadow: "0 0 0 3px rgba(236,201,75,0.5)",
                                outline: "none",
                            }}
                            _hover={{ borderColor: "yellow.300" }}
                            pr="3rem"
                            fontSize="sm"
                        />
                        <InputRightElement>
                            <Button
                                type="submit"
                                size="sm"
                                variant="ghost"
                                color="gray.600"
                                borderRadius="full"
                                _hover={{ color: "red.600", bg: "transparent" }}
                                aria-label="Rechercher"
                            >
                                <Icon as={FiSearch} />
                            </Button>
                        </InputRightElement>
                    </InputGroup>
                </Box>
            </Flex>
        </Box>
    );
};

export default NavBar;
