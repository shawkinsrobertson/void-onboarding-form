import { useState, useEffect } from 'react';
import type {CountryCode} from 'void-onboarding-form/app/onboarding/country-codes.ts';

type ParentsProps = {
  parentOne: string;
  parentTwo: string;
  onChange: (updates: { parentOne?: string; parentTwo?: string }) => void;
  onBack: () => void;
  onComplete: () => void;
};


function App() {
  const [data, setData] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users'); //https://api.parser.name/?api_key=YOUR_KEY&endpoint=generate&country_code={country}&results=3
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        const json = await response.json();
        setData(json);
      } catch (err) {
        setError(err.message);
      }
    };

    fetchData();
  }, []);

  if (error) return <p>Error: {error}</p>;

  //return array of names first + last to pass to generateNames function
}

const names = [ //no longer needed once api call is working
  "Avery",
  "Jordan",
  "Morgan",
  "Riley",
  "Taylor",
  "Casey",
  "Jamie",
  "Quinn",
  "Cameron",
  "Robin",
  "Alex",
  "Drew",
];

export function Parents({
  parentOne,
  parentTwo,
  onChange,
  onBack,
  onComplete,
}: ParentsProps) {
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
      <button className="secondary-button" onClick={generateNames} type="button">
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
