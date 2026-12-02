type ParentsProps = {
  parentOne: string;
  parentTwo: string;
  onChange: (updates: { parentOne?: string; parentTwo?: string }) => void;
  onBack: () => void;
  onComplete: () => void;
};

const names = [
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
