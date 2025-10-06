import "./Card.css";

export const Card = (character) => {
    const { name, alias, gender, culture, born, title } = character;

    const card = document.createElement("article");
    card.classList.add("card");

    card.innerHTML = `
        <h2 class="card-name">${name}</h2>
        <p class="card-alias"><strong>Alias:</strong> ${alias}</p>
        <p><strong>Título:</strong> ${title}</p>
        <p><strong>Cultura:</strong> ${culture}</p>
        <p><strong>Género:</strong> ${gender}</p>
        <p><strong>Nacimiento:</strong> ${born}</p>
    `;

    return card;
};