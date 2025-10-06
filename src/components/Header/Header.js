import "./Header.css";

export const Header = (onSearch) => {
    const header = document.createElement("header");
    header.classList.add("header");

    const title = document.createElement("h1");
    title.textContent = "⚔ Game of Codes";

    const searchInput = document.createElement("input");
    searchInput.type = "text";
    searchInput.placeholder = "Buscar personaje";
    searchInput.classList.add("header-search");

    searchInput.addEventListener("input", (e) => {
        const value = e.target.value.trim();
        onSearch?.(value);
    });

    header.append(title, searchInput);

    return header;
};