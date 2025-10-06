export const getCharacters = async (page = 1, pageSize = 50) => {
    const endpoint = `https://anapioficeandfire.com/api/characters?page=${page}&pageSize=${pageSize}`;

    try {
        const response = await fetch(endpoint);
        if(!response.ok) throw new Error("Error cargando los personajes")

        const data = await response.json();

        const characters = data
        .filter(char => char.name && char.name.trim() !== "")
        .map(char => {
            const id = char.url.split("/").pop();

            return {
                id,
                name: char.name,
                alias: char.aliases?.[0] || "-",
                gender: char.gender || "-",
                culture: char.culture || "-",
                born: char.born || "-",
                title: char.titles?.[0] || "-",
                house: char.allegiances?.[0] || null
            };
        });
        return characters;
    } catch (error) {
        console.error("Error en la función getCharacters:", error);
        return [];
    }
};