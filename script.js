
{variant="standard"}
const countriesContainer = document.getElementById("countriesContainer");
const searchInput = document.getElementById("searchInput");
const loader = document.getElementById("loader");
const errorMessage = document.getElementById("errorMessage");

let countries = [];

async function fetchCountries() {
    loader.style.display = "block";

    try {
        const response = await fetch(
            "https://restcountries.com/v3.1/all?fields=name,population,flags"
        );

        if (!response.ok) {
            throw new Error("Failed to fetch data");
        }

        const data = await response.json();

        const selectedCountries = [
            "Pakistan",
            "India",
            "Iran",
            "China",
            "Japan",
            "Russia",
            "United States",
            "Bangladesh",
            "North Korea",
            "Finland"
        ];

        countries = selectedCountries
            .map(countryName =>
                data.find(
                    country => country.name.common === countryName
                )
            )
            .filter(country => country);

        displayCountries(countries);

    } catch (error) {
        errorMessage.textContent =
            "Unable to load countries. Please try again later.";
    } finally {
        loader.style.display = "none";
    }
}

function displayCountries(countryList) {
    countriesContainer.innerHTML = "";

    if (countryList.length === 0) {
        countriesContainer.innerHTML = "<p>No country found.</p>";
        return;
    }

    countryList.forEach(country => {
        countriesContainer.innerHTML += `
            <div class="card">
                <img src="${country.flags.png}" alt="${country.name.common} Flag">
                <h3>${country.name.common}</h3>
                <p>
                    <strong>Population:</strong>
                    ${country.population.toLocaleString()}
                </p>
            </div>
        `;
    });
}

searchInput.addEventListener("input", () => {
    const searchValue = searchInput.value.toLowerCase();

    const filteredCountries = countries.filter(country =>
        country.name.common
            .toLowerCase()
            .includes(searchValue)
    );

    displayCountries(filteredCountries);
});

fetchCountries();
