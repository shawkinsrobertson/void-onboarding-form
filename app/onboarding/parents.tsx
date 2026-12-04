import { useState, useEffect } from 'react';
import { continentCountries } from './country-codes';

type ParentsProps = {
  parentOne: string;
  parentTwo: string;
  country: string;
  onChange: (updates: { parentOne?: string; parentTwo?: string }) => void;
  onBack: () => void;
  onComplete: () => void;
};

type NameApiResponse = {
  data: {
    name: {
      firstname: { name: string };
      lastname: { name: string };
    };
  }[];
};


  //filter data based on country code from birth-time-location.tsx and return array of names first + last to pass to generateNames function

export function Parents({
  parentOne,
  parentTwo,
  country,
  onChange,
  onBack,
  onComplete,
}: ParentsProps) {
  const countryCode = continentCountries
    .flatMap(({ countries }) => countries)
    .find(item => item.country === country)?.code;
  const [names, setNames] = useState<string[]>([]);

  useEffect(() => {
    const fetchNames = async () => {
        const response = await fetch("/api/names", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ countryCode }),
        });
    
    

  const result: NameApiResponse | null = await response.json();

  if (!response.ok) {
    throw new Error(`Name request failed (${response.status})`);
  }

  if (result === null) {
  throw new Error("Name API returned no data.");
} 
  const nameList = result.data.map(item => `${item.name.firstname.name} ${item.name.lastname.name}`);
  setNames(nameList); 
  console.log(nameList);
  
}
  void fetchNames();
}, []);

  function generateNames() {
    const firstIndex = Math.floor(Math.random() * names.length);
    let secondIndex = Math.floor(Math.random() * (names.length - 1));

    if (secondIndex >= firstIndex) {
      secondIndex += 1;
    }

    onChange({
      parentOne: names[firstIndex],
      parentTwo: names[secondIndex],
    });
  }

  return (
    <form
      className="step-content"
      onSubmit={(event) => {
        event.preventDefault();
        onComplete();
      }}
    >
      <div className="step-heading">
        <h2>Tell us about your parents</h2>
        <p>Add their names, or let us dream up a pair for you.</p>
      </div>
      <label className="field">
        <span>Parent or guardian 1</span>
        <input
          autoComplete="off"
          onChange={(event) => onChange({ parentOne: event.target.value })}
          placeholder="First name"
          required
          value={parentOne}
        />
      </label>
      <label className="field">
        <span>Parent or guardian 2</span>
        <input
          autoComplete="off"
          onChange={(event) => onChange({ parentTwo: event.target.value })}
          placeholder="First name"
          required
          value={parentTwo}
        />
      </label>
      <button className="secondary-button" disabled={names.length < 2} onClick={generateNames} type="button">
        Generate two names
      </button>
      <div className="button-row">
        <button className="back-button" onClick={onBack} type="button">
          Back
        </button>
        <button className="primary-button" type="submit">
          Finish <span aria-hidden="true">→</span>
        </button>
      </div>
    </form>
  );
}
