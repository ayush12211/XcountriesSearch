import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [countries, setCountries] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    fetch("https://countries-search-data-prod-812920491762.asia-south1.run.app/countries")
      .then((res) => res.json())
      .then((data) => setCountries(data))
      .catch((err) => console.error("Error fetching countries:", err));
  }, []);

  const filteredCountries = countries.filter((country) =>
    country.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="container">
  <header className="header">
    <input
      type="text"
      placeholder="Search for countries..."
      className="searchBar"
      value={searchTerm}
      onChange={(e) => setSearchTerm(e.target.value)}
    />
  </header>

  <main className="countriesGrid">
    {filteredCountries.map((country, index) => (
      <div key={index} className="countryCard">
        <img src={country.flag} alt={country.name} />
        <p>{country.name}</p>
      </div>
    ))}
  </main>
</div>

  );
}

export default App;
