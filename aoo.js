let URL = "https://restcountries.com/v3.1/region/europe";

let box = document.getElementById("box");
let search = document.querySelector("input");

let allCountries = [];

fetch(URL)
  .then(response => response.json())
  .then(data => {
    allCountries = data;
    showCountries(allCountries);
  });

function showCountries(countries) {
  box.innerHTML = "";
  countries.map(item => {
    box.innerHTML += `
      <div class="Aziz">
        <img class="Asadbek" src=${item.coatOfArms.png || "https://via.placeholder.com/80"} />
        <p class="Kamron">${item.name.official}</p>
      </div>`;
  });
}

search.addEventListener("input", (e) => {
  let value = e.target.value.toLowerCase();
  let filtered = allCountries.filter(item =>
    item.name.official.toLowerCase().includes(value)
  );
  showCountries(filtered);
});

function changeColor() {
  document.body.classList.toggle("light");
}
