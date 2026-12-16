import { continentCountries } from './country-codes';

type BirthTimeLocationProps = {
  continent: string;
  country: string;
  birthTime: string;
  onChange: (updates: { continent?: string; country?: string; birthTime?: string }) => void;
  onBack: () => void;
  onContinue: () => void;
};

const continents = [ 
  "Africa",
  "Asia",
  "Europe",
  "North America",
  "South America",
  "Oceania",
];

const countryList = (continent:string) => 
  continentCountries.find(item => item.continent === continent)?.countries ?? [];

export function BirthTimeLocation({
  continent,
  country,
  birthTime,
  onChange,
  onBack,
  onContinue,
}: BirthTimeLocationProps) {
  function chooseRandomDetails() {
    const randomContinent =
      continents[Math.floor(Math.random() * continents.length)];
    const randomCountry = countryList(randomContinent)[
      Math.floor(Math.random() * countryList(randomContinent).length)
    ].country;
    const minutesSinceMidnight = Math.floor(Math.random() * 24 * 60);
    const hours = String(Math.floor(minutesSinceMidnight / 60)).padStart(
      2,
      "0",
    );
    const minutes = String(minutesSinceMidnight % 60).padStart(2, "0");

    onChange({
      continent: randomContinent,
      country: randomCountry,
      birthTime: `${hours}:${minutes}`,
    });
  }

  return (
    <form
      className="step-content"
      onSubmit={(event) => {
        event.preventDefault();
        onContinue();
      }}
    >
      <div className="step-heading">
        <h2>When and where?</h2>
        <p>Every detail helps bring your story into focus.</p>
      </div>
      <label className="field">
        <span>Continent of birth</span>
        <select
          onChange={(event) =>
            onChange({ continent: event.target.value, country: "" })
          }
          required
          value={continent}
        >
          <option disabled value="">
            Choose a continent
          </option>
          {continents.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </label>
      <label className="field">
        <span>Country of birth</span>
        <select
          onChange={(event) => onChange({ country: event.target.value })}
          required
          value={country}
        >
          <option disabled value="">
            Choose a country
          </option>
          {countryList(continent).map((item) => (
            <option key={item.code} value={item.country}>
              {item.country}
            </option>
          ))}
        </select>
      </label>
      <label className="field">
        <span>Time of birth</span>
        <input
          onChange={(event) => onChange({ birthTime: event.target.value })}
          required
          type="time"
          value={birthTime}
        />
      </label>
      <button
        className="secondary-button"
        onClick={chooseRandomDetails}
        type="button"
      >
        Surprise me with a place &amp; time
      </button>
      <div className="button-row">
        <button className="back-button" onClick={onBack} type="button">
          Back
        </button>
        <button className="primary-button" type="submit">
          Continue <span aria-hidden="true">→</span>
        </button>
      </div>
    </form>
  );
}
