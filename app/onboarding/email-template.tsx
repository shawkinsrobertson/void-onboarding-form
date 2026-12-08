import { Img } from "react-email";
import type { OnboardingDetails } from "./types";

interface EmailTemplateProps {
  map: string;
  details: OnboardingDetails;
}

export function EmailTemplate({ map, details }: EmailTemplateProps) {
  return (
    <div>
      <h1>{details.name}'s New Beginning</h1>
      <Img
        src={map}
        alt={`Map of ${details.country}`}
        width="600"
        style={{ display: "block", width: "100%", maxWidth: "600px", height: "auto" }}
      />
      <div>
        <p>{details.name}</p>
        <p>{details.country}, {details.continent}</p>
        <p>{details.birthDate}, {details.birthTime}</p>
        <p>{details.parentOne}, {details.parentTwo}</p>
      </div>
      <div>
        <p></p>
        <div>
            <h2>Go to the Limits of Your Longing</h2>
            <p>`
                God speaks to each of us as he makes us,
                then walks with us silently out of the night.

                These are the words we dimly hear:

                You, sent out beyond your recall,
                go to the limits of your longing.
                Embody me.

                Flare up like flame
                and make big shadows I can move in.

                Let everything happen to you: beauty and terror.
                Just keep going. No feeling is final.
                Don’t let yourself lose me.

                Nearby is the country they call life.
                You will know it by its seriousness.

                Give me your hand.
            `</p>
            <p>— Rainer Maria Rilke, <em>Book of Hours</em> I, 59, translated by Anita Barrows and Joanna Macy. The original German can be found <a href='http://rainer-maria-rilke.de/05a059gottsprichtnur.html'>here</a>.</p>
        </div>
      </div>

    </div>
  );
}