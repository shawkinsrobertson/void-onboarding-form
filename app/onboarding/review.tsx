import type { OnboardingDetails } from "../onboarding/types";

type ReviewProps = { details: OnboardingDetails };

export function Review({ details }: ReviewProps) {
  return(
    <> 
    <section className="review-header">
      <h2>You're in!</h2>
      <div className='map-placeholder'></div>
    </section>
    <section className="review-card" aria-label="Review your details">
        <h3>Your Next Start</h3>
        <div className="review-content">
          <p>Who: {details.name}</p>
          <p>When: {details.birthDate}</p>
          <p>Where: {details.country}, {details.continent}</p>
          <p>To Whom: {details.parentOne} and {details.parentTwo}</p>
        </div>
    </section>
    </>
  )
}

