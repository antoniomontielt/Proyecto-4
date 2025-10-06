import './CharacterList.css';
import { getCharacters } from '../../services/api.js';
import { Card } from '../Card/Card.js';

export const CharacterList = () => {
  const section = document.createElement('section');
  section.classList.add('character-list');

  const pagination = document.createElement('div');
  pagination.classList.add('pagination');

  const pageSize = 20;

  const state = {
    allCharacters: [],
    filteredCharacters: [],
    currentPage: 1,
    pageSize,
  };

  const renderPage = (page) => {
    section.innerHTML = '';

    const start = (page - 1) * pageSize;
    const end = start + pageSize;

    const pageCharacters = state.filteredCharacters.slice(start, end);

    pageCharacters.forEach(character => {
      const card = Card(character);

      section.appendChild(card);
    });

    updateButtons();
  };

  const filterCharacters = (query) => {
    state.filteredCharacters = state.allCharacters.filter(char =>
      char.name.toLowerCase().includes(query.toLowerCase())
    );
    state.currentPage = 1;
    renderPage(state.currentPage);
  };

  const btnPrev = document.createElement('button');
  btnPrev.textContent = '← Anterior';
  btnPrev.classList.add('pagination-btn');
  btnPrev.addEventListener('click', () => {
    if (state.currentPage > 1) {
      state.currentPage--;
      renderPage(state.currentPage);
    }
  });

  const btnNext = document.createElement('button');
  btnNext.textContent = 'Siguiente →';
  btnNext.classList.add('pagination-btn');
  btnNext.addEventListener('click', () => {
    if (state.currentPage < Math.ceil(state.filteredCharacters.length / pageSize)) {
      state.currentPage++;
      renderPage(state.currentPage);
    }
  });

  const updateButtons = () => {
    btnPrev.disabled = state.currentPage === 1;
    btnNext.disabled = state.currentPage >= Math.ceil(state.filteredCharacters.length / pageSize);
  };

  pagination.appendChild(btnPrev);
  pagination.appendChild(btnNext);

  const container = document.createElement('div');
  container.classList.add('character-container');
  container.appendChild(section);
  container.appendChild(pagination);

  const init = async () => {
    let page = 1;
    let results = [];

    state.allCharacters = [];
    do {
      results = await getCharacters(page, 50);
      state.allCharacters = state.allCharacters.concat(results);
      page++;
    } while (results.length > 0);

    state.filteredCharacters = [...state.allCharacters];
    renderPage(state.currentPage);
  };

  init();

  return {
    container,
    filterCharacters,
    state,
    renderPage
  };
};
