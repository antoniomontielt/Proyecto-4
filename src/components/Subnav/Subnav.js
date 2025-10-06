import "./Subnav.css";

export const Subnav = (filters, onFilterChange, onReset, houseMap = {}) => {
  const container = document.createElement("nav");
  container.classList.add("subnav");

  const createSelect = (labelText, options, key) => {
    const wrapper = document.createElement("div");
    wrapper.classList.add("subnav-filter");

    const label = document.createElement("label");
    label.textContent = labelText;
    label.setAttribute("for", key);

    const select = document.createElement("select");
    select.id = key;

    const allOption = document.createElement("option");
    allOption.value = "";
    allOption.textContent = "Todos";
    select.appendChild(allOption);

    options.forEach((opt) => {
      const option = document.createElement("option");
      option.value = opt;
      option.textContent =
        key === "house" ? houseMap[opt] || opt : opt;
      select.appendChild(option);
    });

    select.addEventListener("change", () => {
      onFilterChange(key, select.value);
    });

    wrapper.appendChild(label);
    wrapper.appendChild(select);

    return wrapper;
  };

  container.appendChild(createSelect("Género", filters.gender, "gender"));
  container.appendChild(createSelect("Cultura", filters.culture, "culture"));
  container.appendChild(createSelect("Casa", filters.house, "house"));

  const resetBtn = document.createElement("button");
  resetBtn.textContent = "Reiniciar Filtros";
  resetBtn.classList.add("subnav-reset");
  resetBtn.addEventListener("click", () => {
    onReset();
  });
  container.appendChild(resetBtn);

  return container;
};
