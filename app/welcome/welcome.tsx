import { useState } from "react";
import { BirthTimeLocation } from "../onboarding/birth-time-location";
import { Parents } from "../onboarding/parents";
import { Review } from "../onboarding/review";
import type { OnboardingDetails } from "../onboarding/types";

const steps = ["Welcome", "Birth time & place", "Parents"];

export function Welcome() {
  const [step, setStep] = useState(0);
  const [details, setDetails] = useState<OnboardingDetails>({
    name: "",
    birthDate: "",
    continent: "",
    country: "",
    birthTime: "",
    parentOne: "",
    parentTwo: "",
  });
  const [isComplete, setIsComplete] = useState(false);

  function updateDetails(updates: Partial<OnboardingDetails>) {
    setDetails((currentDetails) => ({ ...currentDetails, ...updates }));
  }

  return (
    <main className="onboarding-page">
      <section className="onboarding-card" >
        <div className="title" aria-labelledby="onboarding-title">
          <h1 id="onboarding-title">Void</h1>
          <p id="onboarding-tagline">Choose the starting point of your next life.</p>
        </div>
        
        {isComplete ? (
          <div className="completion" role="status">
            <Review details={details} />
            <p>“Nearby is the country they call life. You will know it by its seriousness.”</p>
            <caption className="completion-caption">— Rainer Maria Rilke, <em>Book of Hours</em> I, 59</caption>
          </div>
        ) : (
          <>
          <section className="step-and-indicator">
            <ol className="step-list" aria-label="Onboarding progress">
              {steps.map((label, index) => (
                <li
                  className={index === step ? "step active" : "step"}
                  aria-current={index === step ? "step" : undefined}
                  key={label}
                >
                  <span className="step-number"></span>
                  <span className="step-label">{label}</span>
                </li>
              ))}
            </ol>

            {step === 0 && (
              <WelcomeStep
                name={details.name}
                birthDate={details.birthDate}
                onChange={updateDetails}
                onContinue={() => setStep(1)}
              />
            )}
            {step === 1 && (
              <BirthTimeLocation
                continent={details.continent}
                birthTime={details.birthTime}
                country={details.country}
                onChange={updateDetails}
                onBack={() => setStep(0)}
                onContinue={() => setStep(2)}
              />
            )}
            {step === 2 && (
              <Parents
                parentOne={details.parentOne}
                parentTwo={details.parentTwo}
                country={details.country}
                onChange={updateDetails}
                onBack={() => setStep(1)}
                onComplete={() => setIsComplete(true)}
              />
            )}
            </section>
          </>
        )}
      </section>
    </main>
  );
}

type WelcomeStepProps = {
  name: string;
  birthDate: string;
  onChange: (updates: Partial<OnboardingDetails>) => void;
  onContinue: () => void;
};

function WelcomeStep({
  name,
  birthDate,
  onChange,
  onContinue,
}: WelcomeStepProps) {
  return (
      <form
        className="step-content"
        onSubmit={(event) => {
          event.preventDefault();
          onChange({ name: name.trim() });
          onContinue();
        }}
      >
      <div className="step-heading">
        <h2>First, the basics</h2>
        <p>Choose your name and date of birth.</p>
      </div>
      <label className="field">
        <span>Your name</span>
        <input
          autoComplete="name"
          name="name"
          type="text"
          maxLength={100}
          pattern=".*\S.*"
          onChange={(event) => onChange({ name: event.target.value })}
          placeholder="e.g. Alex"
          required
          value={name}
        />
      </label>
      <label className="field">
        <span>Date of birth</span>
        <input
          autoComplete="bday"
          type="date"
          max={new Date().toISOString().slice(0, 10)}
          name="birthDate"
          onChange={(event) => onChange({ birthDate: event.target.value })}
          required
          value={birthDate}
        />
      </label>
      <button className="primary-button" type="submit">
        Continue <span aria-hidden="true">→</span>
      </button>
    </form>
  );
}
