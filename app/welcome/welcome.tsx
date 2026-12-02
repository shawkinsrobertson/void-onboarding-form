import { useState } from "react";
import { BirthTimeLocation } from "../onboarding/birth-time-location";
import { Parents } from "../onboarding/parents";

type OnboardingDetails = {
  name: string;
  birthDate: string;
  continent: string;
  birthTime: string;
  parentOne: string;
  parentTwo: string;
};

const steps = ["Welcome", "Birth time & place", "Parents"];

export function Welcome() {
  const [step, setStep] = useState(0);
  const [details, setDetails] = useState<OnboardingDetails>({
    name: "",
    birthDate: "",
    continent: "",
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
      <section className="onboarding-card" aria-labelledby="onboarding-title">
        <p className="eyebrow">A little about you</p>
        <h1 id="onboarding-title">Your story starts here.</h1>
        <p className="intro">
          Share a few details to make your experience your own.
        </p>

        {isComplete ? (
          <div className="completion" role="status">
            <span className="completion-mark" aria-hidden="true">
              ✓
            </span>
            <h2>You’re all set, {details.name}.</h2>
            <p>Thanks for sharing a little about your story.</p>
          </div>
        ) : (
          <>
            <ol className="step-list" aria-label="Onboarding progress">
              {steps.map((label, index) => (
                <li
                  className={index === step ? "step active" : "step"}
                  aria-current={index === step ? "step" : undefined}
                  key={label}
                >
                  <span className="step-number">{index + 1}</span>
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
                onChange={updateDetails}
                onBack={() => setStep(0)}
                onContinue={() => setStep(2)}
              />
            )}
            {step === 2 && (
              <Parents
                parentOne={details.parentOne}
                parentTwo={details.parentTwo}
                onChange={updateDetails}
                onBack={() => setStep(1)}
                onComplete={() => setIsComplete(true)}
              />
            )}
          </>
        )}
      </section>
      <p className="privacy-note">Your details stay yours.</p>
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
        onContinue();
      }}
    >
      <div className="step-heading">
        <h2>First, the basics</h2>
        <p>What should we call you, and when’s your birthday?</p>
      </div>
      <label className="field">
        <span>Your name</span>
        <input
          autoComplete="name"
          name="name"
          type="text"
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
