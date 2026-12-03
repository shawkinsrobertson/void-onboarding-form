import type { OnboardingDetails } from "../onboarding/types";

type ReviewProps = { details: OnboardingDetails };

export function Review({ details }: ReviewProps) {
  return( 
    <section className="review" aria-label="Review your details">
        <h3>Your Next Start</h3>
        <p>{details.name} — {details.birthDate}</p>
        <p>{details.continent} — {details.birthTime}</p>
        <p>{details.parentOne} & {details.parentTwo}</p>
    </section>
  )
}

