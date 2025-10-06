import "./style.css";
import { Header } from "./components/Header/Header";
import { CharacterList } from "./components/CharacterList/CharacterList";
import { Subnav } from "./components/Subnav/Subnav";

const app = document.querySelector("#app");

let charactersListComponent;

const handleSearch = (query) => {
  if (charactersListComponent) {
    charactersListComponent.filterCharacters(query);
  }
};

const header = Header(handleSearch);
app.appendChild(header);

const init = async () => {
  charactersListComponent = await CharacterList();

  while (charactersListComponent.state.allCharacters.length === 0) {
    await new Promise((res) => setTimeout(res, 50));
  }

  app.appendChild(charactersListComponent.container);

  const uniqueGenders = [
    ...new Set(
      charactersListComponent.state.allCharacters
        .map((c) => c.gender)
        .filter(Boolean)
    ),
  ];
  const uniqueCultures = [
    ...new Set(
      charactersListComponent.state.allCharacters
        .map((c) => c.culture)
        .filter(Boolean)
    ),
  ];

  const houseUrls = [
    ...new Set(
      charactersListComponent.state.allCharacters
        .map((c) => c.house)
        .filter(Boolean)
    ),
  ];

  const houseMap = {};
  await Promise.all(
    houseUrls.map(async (url) => {
      try {
        const res = await fetch(url);
        const data = await res.json();
        houseMap[url] = data.name || url;
      } catch (error) {
        console.error("Error fetching house:", url, error);
        houseMap[url] = url; // fallback
      }
    })
  );

  const uniqueHouses = houseUrls;

  const filters = {
    gender: uniqueGenders,
    culture: uniqueCultures,
    house: uniqueHouses,
  };

  const selectedFilters = { gender: "", culture: "", house: "" };

  const handleFilterChange = (key, value) => {
    selectedFilters[key] = value;

    charactersListComponent.state.filteredCharacters =
      charactersListComponent.state.allCharacters.filter((c) => {
        return (
          (!selectedFilters.gender || c.gender === selectedFilters.gender) &&
          (!selectedFilters.culture || c.culture === selectedFilters.culture) &&
          (!selectedFilters.house || c.house === selectedFilters.house)
        );
      });

    charactersListComponent.state.currentPage = 1;
    charactersListComponent.renderPage(
      charactersListComponent.state.currentPage
    );
  };

  const handleReset = () => {
    selectedFilters.gender = "";
    selectedFilters.culture = "";
    selectedFilters.house = "";

    charactersListComponent.state.filteredCharacters = [
      ...charactersListComponent.state.allCharacters,
    ];
    charactersListComponent.state.currentPage = 1;
    charactersListComponent.renderPage(
      charactersListComponent.state.currentPage
    );
  };

  const subnav = Subnav(filters, handleFilterChange, handleReset, houseMap);
  app.insertBefore(subnav, charactersListComponent.container);
};

init();

