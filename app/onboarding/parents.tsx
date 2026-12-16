import { useState, useEffect, useRef } from 'react';
import { continentCountries } from './country-codes';

type ParentsProps = {
  parentOne: string;
  parentTwo: string;
  country: string;
  onChange: (updates: { parentOne?: string; parentTwo?: string }) => void;
  onBack: () => void;
  onComplete: () => void;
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
  const [namesLoading, setNamesLoading] = useState(true);
  const [namesError, setNamesError] = useState<string | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    const controller = new AbortController();
    setNames([]);
    setNamesLoading(true);
    setNamesError(null);

    const fetchNames = async () => {
      try {
        const response = await fetch("/api/names", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ countryCode }),
          signal: controller.signal,
        });

        const result: unknown = await response.json();
        if (!response.ok) {
          throw new Error(
            typeof result === "object" &&
              result !== null &&
              "error" in result &&
              typeof result.error === "string"
              ? result.error
              : `Name request failed (${response.status})`,
          );
        }

        if (
          typeof result !== "object" ||
          result === null ||
          !("data" in result) ||
          !Array.isArray(result.data)
        ) {
          throw new Error("Name API returned an invalid response.");
        }

        const nameList = result.data.flatMap((item) => {
          if (
            typeof item !== "object" ||
            item === null ||
            !("name" in item) ||
            typeof item.name !== "object" ||
            item.name === null ||
            !("firstname" in item.name) ||
            typeof item.name.firstname !== "object" ||
            item.name.firstname === null ||
            !("name" in item.name.firstname) ||
            typeof item.name.firstname.name !== "string" ||
            !("lastname" in item.name) ||
            typeof item.name.lastname !== "object" ||
            item.name.lastname === null ||
            !("name" in item.name.lastname) ||
            typeof item.name.lastname.name !== "string"
          ) {
            return [];
          }

          return [`${item.name.firstname.name} ${item.name.lastname.name}`];
        });

        if (nameList.length < 2) {
          throw new Error("Not enough names were returned.");
        }
        setNames(nameList);
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") return;
        setNamesError(
          error instanceof Error ? error.message : "Could not load names.",
        );
      } finally {
        setNamesLoading(false);
      }
    };

  void fetchNames();
    return () => controller.abort();
  }, [countryCode]);

  function generateNames() {
    const firstIndex = Math.floor(Math.random() * names.length);
    let secondIndex = Math.floor(Math.random() * (names.length - 1));

    if (secondIndex >= firstIndex) {
      secondIndex += 1;
    }

    const secondInput = formRef.current?.elements.namedItem(
      "parentTwo",
    ) as HTMLInputElement | null;
    secondInput?.setCustomValidity("");
    onChange({
      parentOne: names[firstIndex],
      parentTwo: names[secondIndex],
    });
  }

  return (
    <form
      ref={formRef}
      className="step-content"
      onSubmit={(event) => {
        event.preventDefault();
        const firstName = parentOne.trim();
        const secondName = parentTwo.trim();
        if (
          firstName &&
          secondName &&
          firstName.toLocaleLowerCase() === secondName.toLocaleLowerCase()
        ) {
          const secondInput = event.currentTarget.elements.namedItem(
            "parentTwo",
          ) as HTMLInputElement | null;
          secondInput?.setCustomValidity("Choose two different parent or guardian names.");
          secondInput?.reportValidity();
          return;
        }
        onChange({ parentOne: firstName, parentTwo: secondName });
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
          name="parentOne"
          maxLength={100}
          pattern=".*\S.*"
          onChange={(event) => {
            const secondInput = event.currentTarget.form?.elements.namedItem(
              "parentTwo",
            ) as HTMLInputElement | null;
            secondInput?.setCustomValidity("");
            onChange({ parentOne: event.target.value });
          }}
          placeholder="First name"
          required
          value={parentOne}
        />
      </label>
      <label className="field">
        <span>Parent or guardian 2</span>
        <input
          autoComplete="off"
          name="parentTwo"
          maxLength={100}
          pattern=".*\S.*"
          onChange={(event) => {
            event.currentTarget.setCustomValidity("");
            onChange({ parentTwo: event.target.value });
          }}
          placeholder="First name"
          required
          value={parentTwo}
        />
      </label>
      <button className="secondary-button" disabled={names.length < 2} onClick={generateNames} type="button">
        Generate two names
      </button>
      {namesLoading && <p role="status">Loading suggested names...</p>}
      {namesError && <p role="alert">{namesError}</p>}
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
